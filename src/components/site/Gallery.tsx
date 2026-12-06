import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export type GalleryItem = { src: string; alt: string; caption: string; group: string };

export function Gallery({ items, filters = true }: { items: GalleryItem[]; filters?: boolean }) {
  const groups = ["All", ...Array.from(new Set(items.map((i) => i.group)))];
  const [group, setGroup] = useState("All");
  const [idx, setIdx] = useState<number | null>(null);
  const shown = group === "All" ? items : items.filter((i) => i.group === group);
  const cur = idx === null ? null : shown[idx];

  useEffect(() => {
    if (idx === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIdx(null);
      if (e.key === "ArrowRight") setIdx((i) => (i === null ? i : (i + 1) % shown.length));
      if (e.key === "ArrowLeft") setIdx((i) => (i === null ? i : (i - 1 + shown.length) % shown.length));
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [idx, shown.length]);

  return (
    <div>
      {filters && (
        <div className="mb-8 flex flex-wrap gap-2">
          {groups.map((g) => (
            <button key={g} onClick={() => setGroup(g)} className={cn("border px-4 py-2 text-sm font-semibold transition", g === group ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-foreground")}>{g}</button>
          ))}
        </div>
      )}
      <motion.div layout className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
        <AnimatePresence mode="popLayout">
          {shown.map((it, i) => (
            <motion.button layout key={it.src + it.caption} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}
              onClick={() => setIdx(i)} className={cn("group relative overflow-hidden text-left", i % 5 === 0 ? "row-span-2 aspect-[3/4] md:aspect-auto" : "aspect-square")}>
              <img src={it.src} alt={it.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/85 to-transparent p-4 text-sm font-medium text-ink-foreground">
                <span className="block text-[0.65rem] uppercase tracking-[0.2em] text-gold">{it.group}</span>{it.caption}
              </span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>
      <AnimatePresence>
        {cur && idx !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/95 p-4" role="dialog" aria-modal="true" aria-label={cur.caption} onClick={() => setIdx(null)}>
            <button className="absolute right-4 top-4 p-3 text-ink-foreground" aria-label="Close" onClick={() => setIdx(null)}><X className="size-7" /></button>
            <button className="absolute left-2 p-3 text-ink-foreground md:left-6" aria-label="Previous image" onClick={(e) => { e.stopPropagation(); setIdx((idx - 1 + shown.length) % shown.length); }}><ChevronLeft className="size-8" /></button>
            <motion.figure key={cur.src} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="max-w-5xl" onClick={(e) => e.stopPropagation()}>
              <img src={cur.src} alt={cur.alt} className="max-h-[80vh] w-auto object-contain" />
              <figcaption className="mt-3 text-center text-sm text-ink-muted">{cur.caption}</figcaption>
            </motion.figure>
            <button className="absolute right-2 p-3 text-ink-foreground md:right-6" aria-label="Next image" onClick={(e) => { e.stopPropagation(); setIdx((idx + 1) % shown.length); }}><ChevronRight className="size-8" /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
