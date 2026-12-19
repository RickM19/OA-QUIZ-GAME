import type { ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary" | "outline";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const variants: Record<ButtonVariant, string> = {
  primary: "bg-primary-violet text-white hover:bg-primary-violet/90",

  secondary: "bg-lavender text-primary-violet hover:bg-lavender/80",

  outline:
    "border border-light-border bg-white text-secondary-text hover:bg-soft-surface",
};

export default function Button({
  children,
  variant = "primary",
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`font-reference inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors enabled:cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className} `}
      {...props}
    >
      {children}
    </button>
  );
}
