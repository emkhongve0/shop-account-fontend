import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  success?: boolean;
  hint?: string;
  icon?: ReactNode;
  rightElement?: ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      success,
      hint,
      icon,
      rightElement,
      id,
      className = "",
      ...props
    },
    ref,
  ) => {
    const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-");

    const borderColor = error
      ? "border-red-400 focus:border-red-400 focus:ring-red-200"
      : success
        ? "border-[#10B981] focus:border-[#10B981] focus:ring-emerald-100"
        : "border-slate-200 focus:border-[#2563EB] focus:ring-blue-100";

    return (
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor={inputId}
          className="text-sm font-medium text-[#334155] select-none"
        >
          {label}
          {props.required && (
            <span className="text-red-400 ml-0.5" aria-hidden="true">
              *
            </span>
          )}
        </label>

        <div className="relative">
          {icon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
              {icon}
            </div>
          )}
          <input
            ref={ref}
            id={inputId}
            aria-invalid={!!error}
            aria-describedby={
              error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined
            }
            className={`
              w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#334155]
              placeholder:text-slate-400 transition-all duration-150
              focus:outline-none focus:ring-2
              ${icon ? "pl-9" : ""}
              ${rightElement ? "pr-10" : ""}
              ${borderColor}
              ${className}
            `}
            {...props}
          />
          {rightElement && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              {rightElement}
            </div>
          )}
          {!rightElement && (error || success) && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              {error ? (
                <svg
                  className="w-4 h-4 text-red-400"
                  fill="none"
                  viewBox="0 0 20 20"
                >
                  <path
                    stroke="currentColor"
                    strokeWidth="1.5"
                    d="M10 6v4m0 4h.01M17.32 15H2.68a1 1 0 01-.88-1.48l7.32-13a1 1 0 011.76 0l7.32 13A1 1 0 0117.32 15z"
                  />
                </svg>
              ) : (
                <svg
                  className="w-4 h-4 text-[#10B981]"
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
              )}
            </div>
          )}
        </div>

        <div className="min-h-[18px]">
          {error ? (
            <p
              id={`${inputId}-error`}
              role="alert"
              className="text-xs text-red-500 flex items-center gap-1 animate-[fadeIn_0.15s_ease]"
            >
              {error}
            </p>
          ) : hint ? (
            <p id={`${inputId}-hint`} className="text-xs text-slate-400">
              {hint}
            </p>
          ) : null}
        </div>
      </div>
    );
  },
);

Input.displayName = "Input";
export default Input;
