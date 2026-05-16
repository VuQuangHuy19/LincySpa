import React from "react";

type ButtonProps = {
  /** Visual variant */
  variant?: "primary" | "secondary" | "ghost";
  /** Additional Tailwind classes */
  className?: string;
  /** Click handler */
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  /** Disabled state */
  disabled?: boolean;
  children: React.ReactNode;
};

/**
 * Reusable button component.
 * - `primary` uses gold background.
 * - `secondary` uses rose‑gold background.
 * - `ghost` is transparent with border.
 * Hover animations are included to match the premium design.
 */
export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  className = "",
  onClick,
  disabled = false,
  children,
}) => {
  const baseClasses = "inline-flex items-center justify-center rounded-md px-5 py-3 text-sm font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

  const variantClasses = {
    primary: "bg-gold text-white hover:bg-rose-gold",
    secondary: "bg-rose-gold text-white hover:bg-gold",
    ghost: "border border-gold text-gold bg-transparent hover:bg-gold hover:text-white",
  }[variant];

  return (
    <button
      type="button"
      className={`${baseClasses} ${variantClasses} ${className}`.trim()}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};
