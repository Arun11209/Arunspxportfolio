import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowUp } from "react-icons/fi";

export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setShow(window.scrollY > window.innerHeight * 0.75);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function scrollTop() {
    if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.0 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          initial={{ opacity: 0, scale: 0.7, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 12 }}
          onClick={scrollTop}
          aria-label="Back to top"
          className="fixed bottom-[5.25rem] right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-slate-200/80 bg-white/95 text-[#0f172a] shadow-[0_12px_28px_-10px_rgba(15,23,42,0.2)] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-[#0f172a] hover:text-white sm:bottom-[5.75rem] sm:right-6 sm:h-12 sm:w-12"
        >
          <FiArrowUp className="text-base" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
