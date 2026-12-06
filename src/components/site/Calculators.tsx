import { Link } from "@tanstack/react-router";
import { Calculator, Info } from "lucide-react";
import { useState, type ReactNode } from "react";
import { paverPieces, piecesForArea, VERIFIED_SIZES, type PieceEstimate } from "@/lib/calculators";
import { JALI_DESIGNS } from "@/lib/terracotta";
import { waLink } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

const input = "w-full border border-input bg-card px-3 py-2.5 text-base outline-hidden focus:border-primary focus:ring-2 focus:ring-primary/20";
const num = (s: string) => (s.trim() === "" ? NaN : Number(s));

function Field({ label, id, value, onChange, unit, step = "any", hint }: { label: string; id: string; value: string; onChange: (v: string) => void; unit?: string; step?: string; hint?: string }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">{label}{unit && <span className="text-muted-foreground"> ({unit})</span>}</label>
      <input id={id} type="number" inputMode="decimal" min="0" step={step} value={value} onChange={(e) => onChange(e.target.value)} className={input} />
      {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

function Shell({ title, intro, children, result, summary, product }: { title: string; intro: string; children: ReactNode; result: PieceEstimate | null; summary: string; product: string }) {
  return (
    <div className="border border-border bg-card">
      <div className="flex items-center gap-3 border-b border-border bg-secondary px-6 py-4">
        <Calculator className="size-5 shrink-0 text-primary" />
        <div className="min-w-0"><h3 className="text-lg font-bold">{title}</h3><p className="text-sm text-muted-foreground">{intro}</p></div>
      </div>
      <div className="grid gap-8 p-6 lg:grid-cols-[1.3fr_1fr]">
        <div className="grid gap-4 sm:grid-cols-2">{children}</div>
        <div className="bg-ink p-6 text-ink-foreground" aria-live="polite">
          {result ? (
            <dl className="grid gap-3">
              <Row k="Net area" v={`${fmt(result.netArea)} sq. ft.`} />
              <Row k="Estimated quantity" v={`${result.basePieces.toLocaleString("en-IN")} pcs`} />
              <Row k="Wastage" v={`${result.wastagePieces.toLocaleString("en-IN")} pcs`} />
              <div className="mt-2 border-t border-ink-foreground/20 pt-4">
                <dt className="text-sm text-ink-muted">Total estimated pieces</dt>
                <dd className="font-display text-4xl font-bold text-gold" data-testid="calc-total">{result.totalPieces.toLocaleString("en-IN")}</dd>
              </div>
            </dl>
          ) : (
            <p className="text-ink-muted">Enter the area and verified piece dimensions to see an estimate.</p>
          )}
          <p className="mt-5 flex gap-2 text-xs text-ink-muted"><Info className="size-4 shrink-0" />Online calculations are estimates only, not a final quotation. Confirm sizes and quantity with our team.</p>
          <div className="mt-5 grid gap-2">
            <a href={waLink(`Hello SHRII RAM ENTERPRISESZ, please quote for ${product}.\n${summary}`)} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-whatsapp px-4 py-3 font-semibold text-primary-foreground"><WhatsAppIcon className="size-4" /> Get quotation on WhatsApp</a>
            <Link to="/contact" hash="quote" className="border border-ink-foreground/30 px-4 py-3 text-center font-semibold">Request Best Price</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
const fmt = (n: number) => n.toLocaleString("en-IN", { maximumFractionDigits: 2 });
function Row({ k, v }: { k: string; v: string }) {
  return <div className="flex justify-between gap-4"><dt className="text-sm text-ink-muted">{k}</dt><dd className="font-semibold">{v}</dd></div>;
}
const summaryOf = (parts: string[], r: PieceEstimate | null) =>
  [...parts, r ? `Net area: ${fmt(r.netArea)} sq ft, estimate: ${r.totalPieces} pcs (incl. ${r.wastagePieces} wastage)` : ""].filter(Boolean).join("\n");

export function AacCalculator() {
  const [len, setLen] = useState(""); const [ht, setHt] = useState("");
  const [thick, setThick] = useState<"4-inch" | "6-inch" | "8-inch">("6-inch");
  const verified = VERIFIED_SIZES.aac[thick];
  const [fl, setFl] = useState(""); const [fh, setFh] = useState("");
  const [ded, setDed] = useState("0"); const [joint, setJoint] = useState("0"); const [w, setW] = useState("5");
  const faceL = verified?.faceL ?? num(fl); const faceH = verified?.faceH ?? num(fh);
  const r = piecesForArea({ grossArea: num(len) * num(ht), deductions: num(ded) || 0, faceL, faceH, joint: num(joint) || 0, wastagePct: num(w) || 0 });
  return (
    <Shell title="AAC block quantity calculator" intro="Wall size, openings and wastage → estimated block count." result={r} product={`AAC Blocks (${thick})`}
      summary={summaryOf([`Wall: ${len || "?"} × ${ht || "?"} ft, openings ${ded || 0} sq ft`, `Block face: ${faceL || "?"} × ${faceH || "?"} in`], r)}>
      <Field id="aac-len" label="Wall length" unit="ft" value={len} onChange={setLen} />
      <Field id="aac-ht" label="Wall height" unit="ft" value={ht} onChange={setHt} />
      <div>
        <label htmlFor="aac-thick" className="mb-1.5 block text-sm font-medium">Block thickness</label>
        <select id="aac-thick" value={thick} onChange={(e) => setThick(e.target.value as typeof thick)} className={input}>
          <option value="4-inch">4-inch</option><option value="6-inch">6-inch</option><option value="8-inch">8-inch</option>
        </select>
      </div>
      <Field id="aac-ded" label="Door/window deductions" unit="sq. ft." value={ded} onChange={setDed} />
      {verified ? (
        <p className="text-sm sm:col-span-2">Block face: {verified.faceL} × {verified.faceH} in (confirmed)</p>
      ) : (
        <>
          <Field id="aac-fl" label="Block face length" unit="in" value={fl} onChange={setFl} hint="Ask us for the exact block size in stock." />
          <Field id="aac-fh" label="Block face height" unit="in" value={fh} onChange={setFh} />
        </>
      )}
      <Field id="aac-joint" label="Joint allowance" unit="in" value={joint} onChange={setJoint} />
      <Field id="aac-w" label="Wastage" unit="%" value={w} onChange={setW} />
    </Shell>
  );
}

export function JaliCalculator({ defaultDesign }: { defaultDesign?: string }) {
  const [wd, setWd] = useState(""); const [ht, setHt] = useState("");
  const [design, setDesign] = useState(defaultDesign ?? JALI_DESIGNS[0]?.name ?? "");
  const [fl, setFl] = useState(""); const [fh, setFh] = useState("");
  const [joint, setJoint] = useState("0"); const [w, setW] = useState("3");
  const r = piecesForArea({ grossArea: num(wd) * num(ht), faceL: num(fl), faceH: num(fh), joint: num(joint) || 0, wastagePct: num(w) || 0 });
  return (
    <Shell title="Terracotta jali calculator" intro="Net area × 144 ÷ effective face area, rounded up to whole pieces." result={r} product={`Terracotta Jali — ${design}`}
      summary={summaryOf([`Opening: ${wd || "?"} × ${ht || "?"} ft`, `Face: ${fl || "?"} × ${fh || "?"} in, joint ${joint || 0} in`], r)}>
      <Field id="jali-w" label="Wall/opening width" unit="ft" value={wd} onChange={setWd} />
      <Field id="jali-h" label="Wall/opening height" unit="ft" value={ht} onChange={setHt} />
      <div className="sm:col-span-2">
        <label htmlFor="jali-design" className="mb-1.5 block text-sm font-medium">Jali design</label>
        <select id="jali-design" value={design} onChange={(e) => setDesign(e.target.value)} className={input}>
          {JALI_DESIGNS.map((d) => <option key={d.slug} value={d.name}>{d.name}</option>)}
        </select>
      </div>
      <Field id="jali-fl" label="Face width" unit="in" value={fl} onChange={setFl} hint="Sizes differ by design — confirm with us." />
      <Field id="jali-fh" label="Face height" unit="in" value={fh} onChange={setFh} />
      <Field id="jali-joint" label="Joint allowance" unit="in" value={joint} onChange={setJoint} />
      <Field id="jali-wst" label="Extra / wastage" unit="%" value={w} onChange={setW} />
    </Shell>
  );
}

const PATTERNS = ["Stretcher bond", "Herringbone", "Basket weave", "Random / mixed", "Not sure"];
export function PaverCalculator() {
  const [area, setArea] = useState("");
  const preset = VERIFIED_SIZES.paver;
  const [type, setType] = useState(preset[0]?.label ?? "custom");
  const [cov, setCov] = useState(""); const [thick, setThick] = useState(""); const [pattern, setPattern] = useState(PATTERNS[0]!); const [w, setW] = useState("5");
  const chosen = preset.find((p) => p.label === type);
  const coverage = chosen?.coverageSqIn ?? num(cov);
  const r = paverPieces({ area: num(area), coverageSqIn: coverage, wastagePct: num(w) || 0 });
  return (
    <Shell title="Paver block calculator" intro="Paving area in sq. ft. → number of pieces." result={r} product={`Paver Blocks${chosen ? ` (${chosen.label})` : ""}`}
      summary={summaryOf([`Area: ${area || "?"} sq ft`, `Coverage per piece: ${coverage || "?"} sq in`, `Thickness: ${thick || "not specified"} mm, pattern: ${pattern}`], r)}>
      <Field id="pav-area" label="Total paving area" unit="sq. ft." value={area} onChange={setArea} />
      {preset.length > 0 && (
        <div>
          <label htmlFor="pav-type" className="mb-1.5 block text-sm font-medium">Paver size / type</label>
          <select id="pav-type" value={type} onChange={(e) => setType(e.target.value)} className={input}>
            {preset.map((p) => <option key={p.label}>{p.label}</option>)}<option value="custom">Other (enter coverage)</option>
          </select>
        </div>
      )}
      {!chosen && <Field id="pav-cov" label="Coverage per piece" unit="sq. in." value={cov} onChange={setCov} hint="Effective area one piece covers — confirm with us for your design." />}
      <Field id="pav-thick" label="Thickness" unit="mm" value={thick} onChange={setThick} />
      <div>
        <label htmlFor="pav-pattern" className="mb-1.5 block text-sm font-medium">Laying pattern</label>
        <select id="pav-pattern" value={pattern} onChange={(e) => setPattern(e.target.value)} className={input}>{PATTERNS.map((p) => <option key={p}>{p}</option>)}</select>
      </div>
      <Field id="pav-w" label="Wastage" unit="%" value={w} onChange={setW} hint="Patterns with more cutting usually need more." />
    </Shell>
  );
}
