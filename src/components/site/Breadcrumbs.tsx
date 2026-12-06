import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

export function Breadcrumbs({ items }: { items: { label: string; to?: "/" | "/products" | "/terracotta-studio" }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm">
      <ol className="flex flex-wrap items-center gap-1.5 text-muted-foreground">
        {items.map((it, i) => (
          <li key={it.label} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="size-3.5" />}
            {it.to ? <Link to={it.to} className="hover:text-foreground">{it.label}</Link> : <span aria-current="page" className="font-semibold text-foreground">{it.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
