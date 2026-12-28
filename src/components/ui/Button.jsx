import { forwardRef } from "react";
import MagneticButton from "./MagneticButton";

const VARIANTS = {
  accent:
    "bg-[var(--color-accent)] text-white shadow-[0_12px_28px_-10px_rgba(91,92,230,0.55)] hover:bg-[var(--color-accent-deep)]",
  dark:
    "bg-[#0f172a] text-white shadow-[0_14px_32px_-8px_rgba(124,92,255,0.5)] hover:bg-[#1e293b]",
  solid:
    "bg-[#0f172a] text-white shadow-[0_10px_24px_-10px_rgba(15,23,42,0.45)] hover:bg-[var(--color-accent)]",
  solidLight:
    "bg-white text-[#0f172a] shadow-[0_12px_28px_-12px_rgba(15,23,42,0.2)] hover:bg-indigo-50",
  white:
    "bg-white text-[#0f172a] border border-slate-200 shadow-[0_10px_24px_-12px_rgba(15,23,42,0.16)] hover:border-slate-300",
  outline:
    "bg-transparent border border-current/25 text-current hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]",
  ghost:
    "bg-transparent text-current hover:text-[var(--color-accent)]",
};

const SIZES = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

const Button = forwardRef(function Button(
  {
    as: Tag = "button",
    variant = "dark",
    size = "md",
    magnetic = false,
    icon,
    iconPosition = "right",
    className = "",
    children,
    ...rest
  },
  ref
) {
  const content = (
    <Tag
      ref={magnetic ? undefined : ref}
      className={`group relative inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition-all duration-250 ease-out hover:-translate-y-0.5 ${
        VARIANTS[variant] || VARIANTS.dark
      } ${SIZES[size] || SIZES.md} ${className}`}
      {...rest}
    >
      {icon && iconPosition === "left" && (
        <span className="transition-transform group-hover:-translate-x-0.5">{icon}</span>
      )}
      <span>{children}</span>
      {icon && iconPosition === "right" && (
        <span className="transition-transform group-hover:translate-x-0.5">{icon}</span>
      )}
    </Tag>
  );

  if (!magnetic) return content;
  return <MagneticButton strength={0.2}>{content}</MagneticButton>;
});

export default Button;
