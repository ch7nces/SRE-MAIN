import { useState } from "react";
import { CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { enquirySchema } from "@/lib/enquiry";
import { PRODUCTS } from "@/lib/products";
import { WA } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { cn } from "@/lib/utils";

type Kind = "quote" | "visit" | "contact";
const field = "w-full border border-input bg-card px-4 py-3 text-base outline-hidden transition focus:border-primary focus:ring-2 focus:ring-primary/20";

export function EnquiryForm({ kind, defaultProduct, dark = false }: { kind: Kind; defaultProduct?: string; dark?: boolean }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const raw: Record<string, string> = { enquiry_type: kind };
    fd.forEach((v, k) => { const s = String(v).trim(); if (s) raw[k] = s; });
    const parsed = enquirySchema.safeParse(raw);
    if (kind === "quote" && parsed.success && !parsed.data.product) {
      setErrors({ product: "Please choose a product" }); return;
    }
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const i of parsed.error.issues) { const k = String(i.path[0]); errs[k] ??= i.message; }
      setErrors(errs); return;
    }
    setErrors({});
    setStatus("sending");
    const { error } = await supabase.from("enquiries").insert({
      ...parsed.data,
      product: parsed.data.product ?? null,
      quantity: parsed.data.quantity ?? null,
      location: parsed.data.location ?? null,
      preferred_date: parsed.data.preferred_date ?? null,
      message: parsed.data.message ?? null,
    });
    if (error) { setStatus("error"); return; }
    setStatus("ok");
    e.currentTarget?.reset?.();
  }

  const label = cn("mb-1.5 block text-sm font-medium", dark ? "text-ink-foreground" : "text-foreground");
  const err = (k: string) => errors[k] && <p className="mt-1 text-sm text-destructive" role="alert">{errors[k]}</p>;

  if (status === "ok") {
    return (
      <div className={cn("border p-8 text-center", dark ? "border-ink-foreground/20 text-ink-foreground" : "border-border bg-card")} role="status">
        <CheckCircle2 className="mx-auto size-12 text-whatsapp" />
        <h3 className="mt-4 text-2xl font-bold">Thank you — request received.</h3>
        <p className={cn("mt-2", dark ? "text-ink-muted" : "text-muted-foreground")}>Our team will call you back shortly. For a faster reply, message us on WhatsApp.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={WA.general} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-whatsapp px-5 py-3 font-semibold text-primary-foreground"><WhatsAppIcon className="size-4" /> WhatsApp Us</a>
          <button onClick={() => setStatus("idle")} className="border border-current px-5 py-3 font-semibold">Send another</button>
        </div>
      </div>
    );
  }

  const submitLabel = kind === "quote" ? "Request My Quotation" : kind === "visit" ? "Schedule My Visit" : "Send Enquiry";
  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <div><label htmlFor={`${kind}-name`} className={label}>Full Name *</label><input id={`${kind}-name`} name="full_name" autoComplete="name" maxLength={100} className={field} />{err("full_name")}</div>
      <div><label htmlFor={`${kind}-phone`} className={label}>Phone Number *</label><input id={`${kind}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={15} className={field} />{err("phone")}</div>
      {kind !== "contact" && (
        <div className={kind === "visit" ? "" : "sm:col-span-2"}>
          <label htmlFor={`${kind}-product`} className={label}>Interested Product{kind === "quote" ? " *" : ""}</label>
          <select id={`${kind}-product`} name="product" defaultValue={defaultProduct ?? ""} className={field}>
            <option value="">Select a product</option>
            {PRODUCTS.map((p) => <option key={p.slug} value={p.name}>{p.name}</option>)}
            <option value="Multiple products">Multiple products</option>
          </select>
          {err("product")}
        </div>
      )}
      {kind === "visit" && (
        <div><label htmlFor="visit-date" className={label}>Preferred Visit Date</label><input id="visit-date" name="preferred_date" type="date" className={field} />{err("preferred_date")}</div>
      )}
      {kind === "quote" && (
        <>
          <div><label htmlFor="quote-qty" className={label}>Approximate Quantity</label><input id="quote-qty" name="quantity" maxLength={100} placeholder="e.g. 5,000 pieces" className={field} />{err("quantity")}</div>
          <div><label htmlFor="quote-loc" className={label}>Delivery Location</label><input id="quote-loc" name="location" maxLength={200} placeholder="Area, city" className={field} />{err("location")}</div>
        </>
      )}
      <div className="sm:col-span-2">
        <label htmlFor={`${kind}-msg`} className={label}>{kind === "quote" ? "Additional Requirements" : "Message"}</label>
        <textarea id={`${kind}-msg`} name="message" rows={4} maxLength={1000} className={field} />{err("message")}
      </div>
      {status === "error" && (
        <p className="flex items-start gap-2 text-sm text-destructive sm:col-span-2" role="alert"><AlertCircle className="mt-0.5 size-4 shrink-0" />We couldn't send your request. Please try again, or message us on WhatsApp.</p>
      )}
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" disabled={status === "sending"} className="inline-flex items-center gap-2 bg-primary px-7 py-3.5 font-semibold text-primary-foreground transition hover:bg-ink active:scale-[0.98] disabled:opacity-70">
          {status === "sending" && <Loader2 className="size-4 animate-spin" />}{submitLabel}
        </button>
        <a href={kind === "visit" ? WA.visit : WA.price} target="_blank" rel="noopener noreferrer" className={cn("inline-flex items-center gap-2 text-sm font-semibold", dark ? "text-ink-foreground" : "text-foreground")}>
          <WhatsAppIcon className="size-4 text-whatsapp" /> or enquire on WhatsApp
        </a>
      </div>
    </form>
  );
}
