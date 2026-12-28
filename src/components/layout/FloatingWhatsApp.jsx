import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { whatsappChatLink } from "@/lib/whatsapp";

/**
 * Persistent floating WhatsApp button rendered on EVERY page via App.jsx
 * so visitors can message Arun directly in one tap from any route.
 */
export default function FloatingWhatsApp() {
  return (
    <motion.a
      href={whatsappChatLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Arun Gupta on WhatsApp"
      initial={{ opacity: 0, scale: 0.75, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-2.5 sm:bottom-6 sm:right-6"
    >
      {/* Hover label pill (desktop) */}
      <span className="pointer-events-none hidden translate-x-2 rounded-full border border-slate-200/90 bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#0f172a] opacity-0 shadow-[0_12px_28px_-10px_rgba(15,23,42,0.2)] backdrop-blur-md transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 sm:inline-flex">
        Chat on WhatsApp
      </span>

      {/* Circular icon button with subtle availability pulse */}
      <span className="relative flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_14px_30px_-8px_rgba(37,211,102,0.6),0_4px_12px_-4px_rgba(15,23,42,0.2)] transition-transform duration-200 group-hover:scale-108 group-active:scale-95 sm:h-14 sm:w-14">
        <span
          className="absolute inset-0 rounded-full bg-[#25D366] opacity-40"
          style={{ animation: "pulse-soft 2.6s ease-in-out infinite" }}
          aria-hidden="true"
        />
        <FaWhatsapp className="relative z-10 text-2xl sm:text-[1.7rem]" />
      </span>
    </motion.a>
  );
}
