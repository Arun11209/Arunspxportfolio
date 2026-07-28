import { forwardRef } from "react";
import MagneticButton from "./MagneticButton";

const VARIANTS = {
  primary:
    "text-white bg-gradient-to-r from-[var(--color-accent-blue)] via-[var(--color-accent-violet)] to-[var(--color-accent-cyan)] bg-[length:200%_auto] hover:bg-[position:100%_0] shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_10px_30px_-10px_rgba(139,92,246,0.55)]",
  secondary:
    "glass text-current hover:border-[var(--color-accent-cyan)]/50",
  ghost:
    "bg-transparent text-current hover:bg-white/5",
};

const SIZES = {
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
  sm: "px-4 py-2 text-xs",
};

const Button = forwardRef(function Button(
  { as: Tag = "button", variant = "primary", size = "md", magnetic = true, icon, iconPosition = "right", className = "", children, ...rest },
  ref
) {
  const content = (
    <Tag
      ref={magnetic ? undefined : ref}
      className={`group relative inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition-all duration-300 ease-out ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...rest}
    >
      {icon && iconPosition === "left" && <span className="transition-transform group-hover:-translate-x-0.5">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === "right" && <span className="transition-transform group-hover:translate-x-0.5">{icon}</span>}
    </Tag>
  );

  if (!magnetic) return content;

  return (
    <MagneticButton strength={0.3}>
      {content}
    </MagneticButton>
  );
});

export default Button;
