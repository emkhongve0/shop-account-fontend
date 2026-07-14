import { type ButtonHTMLAttributes, type ReactNode } from "react";
import Spinner from "./Spinner";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  variant?: "primary" | "ghost";
  children: ReactNode;
}

export default function Button({
  loading = false,
  variant = "primary",
  children,
  disabled,
  className = "",
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading;

  const base =
    "relative inline-flex items-center justify-center gap-2 w-full rounded-[14px] px-4 py-3 text-sm font-semibold tracking-tight transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";

  const variants = {
    primary:
      "bg-[#2563EB] text-white shadow-md shadow-blue-500/20 hover:bg-[#1d4ed8] active:scale-[0.98] focus-visible:ring-[#2563EB] disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none disabled:hover:bg-[#2563EB]",
    ghost:
      "bg-transparent text-[#334155] hover:bg-slate-100 active:scale-[0.98] focus-visible:ring-slate-400",
  };

  return (
    <button
      {...props}
      disabled={isDisabled}
      className={`${base} ${variants[variant]} ${className}`}
      aria-busy={loading}
    >
      {loading && <Spinner className="text-white/80" />}
      <span className={loading ? "opacity-80" : ""}>{children}</span>
    </button>
  );
}
