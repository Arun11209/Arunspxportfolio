import { motion, AnimatePresence } from "framer-motion";
import { FiSun, FiMoon } from "react-icons/fi";
import { useTheme } from "@/context/ThemeContext";

/**
 * Note: this intentionally does NOT use the View Transitions API. In
 * testing, `document.startViewTransition()`'s update callback would
 * silently never fire on a meaningful fraction of clicks (a browser-level
 * timing quirk, not something app code can reliably guard against) —
 * unacceptable for a control this central. A direct state update plus the
 * CSS color/background transitions already defined in index.css gives a
 * smooth, and always-reliable, theme switch.
 */
export default function ThemeToggle({ className = "" }) {
  const { theme, toggleTheme, isDark } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      data-cursor="link"
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      className={`glass relative flex h-10 w-10 items-center justify-center rounded-full text-current transition-colors ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
          transition={{ duration: 0.25 }}
          className="flex items-center justify-center"
        >
          {isDark ? <FiMoon className="text-base" /> : <FiSun className="text-base" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
