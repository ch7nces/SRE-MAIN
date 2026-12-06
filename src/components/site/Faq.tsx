
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/i18n";

export const FAQS = [
  { q: "Which construction materials do you provide?", a: "We supply AAC blocks, terracotta jali, cladding bricks, paver blocks, red bricks, fly ash bricks, cover blocks, roofing tiles (kavelu), aggregates and construction adhesives." },
  { q: "Do you offer wholesale and retail supply?", a: "Yes. We supply both wholesale quantities for builders and contractors and retail quantities for individual home owners." },
  { q: "Can I visit your display yard?", a: `Absolutely. Visit our display yard at ${SITE.fullAddress} to see, touch and compare materials before you buy. Message us on WhatsApp to schedule your visit.` },
  { q: "Do you provide installation services?", a: "Yes, we provide expert installation services. Share your requirement with us and our team will guide you." },
  { q: "How can I get product pricing?", a: "Prices change with market rates and quantity, so we share the latest price on request. Tap “Request Latest Price” on any product or send us a WhatsApp message." },
  { q: "Can I request a quotation for bulk orders?", a: "Yes. Fill in the quotation form with the product, approximate quantity and delivery location, and we will get back to you with the best quotation." },
  { q: "How can I contact your team?", a: `Call or WhatsApp us on ${SITE.phone}, call ${SITE.altPhone}, or send an enquiry through the contact form.` },
  { q: "Where is your business located?", a: `${SITE.fullAddress}.` },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const { t, language } = useLanguage();

  const questions = t.shared.faq.map((item, index) => {
    if (language === "hi" && index === 2) {
      return {
        ...item,
        a: `${item.a} पता: ${SITE.fullAddress} अपनी विज़िट का समय तय करने के लिए हमें WhatsApp करें।`,
      };
    }

    if (language === "hi" && index === 6) {
      return {
        ...item,
        a: `${item.a} फोन: ${SITE.phone} / ${SITE.altPhone}`,
      };
    }

    if (language === "hi" && index === 7) {
      return {
        ...item,
        a: `${item.a} पता: ${SITE.fullAddress}`,
      };
    }

    return item;
  });

  return (
    <div className="divide-y divide-border border-y border-border">
      {questions.map((item, i) => (
        <div key={i}>
          <h3>
            <button
              className="flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-semibold"
              aria-expanded={open === i}
              onClick={() => setOpen(open === i ? null : i)}
            >
              {item.q}
              <Plus
                className={cn(
                  "size-5 shrink-0 text-primary transition-transform duration-300",
                  open === i && "rotate-45"
                )}
              />
            </button>
          </h3>

          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="overflow-hidden"
              >
                <p className="max-w-3xl pb-6 leading-relaxed text-muted-foreground">
                  {item.a}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
