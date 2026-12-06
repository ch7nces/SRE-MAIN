import { useEffect, useState } from "react";
import { waLink } from "@/lib/site";

/** Builds a WhatsApp enquiry link for a product, optional design/size, and the current page URL (added after hydration). */
export function useWaEnquiry(product: string, choice?: string) {
  const [url, setUrl] = useState("");
  useEffect(() => setUrl(window.location.href), []);
  const what = choice ? `${product} (${choice})` : product;
  const msg = `Hello SHRII RAM ENTERPRISESZ, I am interested in ${what}. I would like to know about the available options, specifications and pricing.${url ? `\nPage: ${url}` : ""}`;
  return waLink(msg);
}
