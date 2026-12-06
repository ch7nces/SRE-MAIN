import { useWaEnquiry } from "@/hooks/use-wa-enquiry";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { cn } from "@/lib/utils";

export function WaEnquiryButton({ product, choice, label = "Enquire on WhatsApp", className }: { product: string; choice?: string; label?: string; className?: string }) {
  const href = useWaEnquiry(product, choice);
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cn("inline-flex items-center justify-center gap-2 bg-whatsapp px-6 py-3.5 font-semibold text-primary-foreground hover:opacity-90", className)}>
      <WhatsAppIcon className="size-5" /> {label}
    </a>
  );
}
