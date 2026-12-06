import { motion } from "framer-motion";
import { WA } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function WhatsAppFloat() {
  return (
    <motion.a href={WA.general} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp"
      initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 1.2, type: "spring", stiffness: 200, damping: 18 }}
      whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.95 }}
      className="fixed bottom-5 right-5 z-40 flex size-14 items-center justify-center rounded-full bg-whatsapp text-primary-foreground shadow-elegant md:bottom-8 md:right-8">
      <WhatsAppIcon className="size-7" />
    </motion.a>
  );
}
