import { type ReactNode } from "react";

interface AlertProps {
  type: "success" | "error" | "info";
  children: ReactNode;
}

const config = {
  success: {
    bg: "bg-emerald-50 border-emerald-200",
    text: "text-emerald-800",
    icon: (
      <svg
        className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5"
        fill="none"
        viewBox="0 0 20 20"
      >
        <path
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4 10l4.5 4.5L16 6"
        />
      </svg>
    ),
  },
  error: {
    bg: "bg-red-50 border-red-200",
    text: "text-red-800",
    icon: (
      <svg
        className="w-4 h-4 text-red-500 shrink-0 mt-0.5"
        fill="none"
        viewBox="0 0 20 20"
      >
        <path
          stroke="currentColor"
          strokeWidth="1.5"
          d="M10 6v4m0 4h.01M17.32 15H2.68a1 1 0 01-.88-1.48l7.32-13a1 1 0 011.76 0l7.32 13A1 1 0 0117.32 15z"
        />
      </svg>
    ),
  },
  info: {
    bg: "bg-blue-50 border-blue-200",
    text: "text-blue-800",
    icon: (
      <svg
        className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5"
        fill="none"
        viewBox="0 0 20 20"
      >
        <path
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          d="M10 9v4m0 3h.01M10 6a.5.5 0 110-1 .5.5 0 010 1z"
        />
        <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
};

export default function Alert({ type, children }: AlertProps) {
  const c = config[type];
  return (
    <div
      role="alert"
      className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-sm font-medium animate-[fadeIn_0.2s_ease] ${c.bg} ${c.text}`}
    >
      {c.icon}
      <span>{children}</span>
    </div>
  );
}
