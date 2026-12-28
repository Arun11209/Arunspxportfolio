import { motion } from "framer-motion";

export default function ProjectCategoryFilter({
  categories,
  active,
  onChange,
  layoutId = "project-filter",
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat) => {
        const isActive = cat === active;
        return (
          <button
            key={cat}
            type="button"
            onClick={() => onChange(cat)}
            className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
              isActive
                ? "text-white"
                : "border border-current/12 text-current/70 hover:border-current/25 hover:text-current"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                className="absolute inset-0 rounded-full bg-[var(--color-accent)] shadow-[0_8px_20px_-8px_rgba(91,92,230,0.65)]"
                transition={{ type: "spring", stiffness: 360, damping: 30 }}
              />
            )}
            <span className="relative z-10">{cat}</span>
          </button>
        );
      })}
    </div>
  );
}
