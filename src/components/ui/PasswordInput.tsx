import { forwardRef, useState, type InputHTMLAttributes } from "react";

interface PasswordInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  success?: boolean;
  showStrength?: boolean;
  strengthLevel?: "weak" | "medium" | "strong" | null;
}

const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  (
    {
      label,
      error,
      success,
      showStrength,
      strengthLevel,
      id,
      required,
      ...props
    },
    ref,
  ) => {
    const [visible, setVisible] = useState(false);
    const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-");

    const borderColor = error
      ? "border-red-400 focus:border-red-400 focus:ring-red-200"
      : success
        ? "border-[#10B981] focus:border-[#10B981] focus:ring-emerald-100"
        : "border-slate-200 focus:border-[#2563EB] focus:ring-blue-100";

    const strengthColors: Record<string, string> = {
      weak: "bg-red-400",
      medium: "bg-amber-400",
      strong: "bg-[#10B981]",
    };
    const strengthLabels: Record<string, string> = {
      weak: "Yếu",
      medium: "Trung bình",
      strong: "Mạnh",
    };
    const strengthLabelColors: Record<string, string> = {
      weak: "text-red-500",
      medium: "text-amber-600",
      strong: "text-[#10B981]",
    };
    const barWidth: Record<string, string> = {
      weak: "w-1/3",
      medium: "w-2/3",
      strong: "w-full",
    };

    return (
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor={inputId}
          className="text-sm font-medium text-[#334155] select-none"
        >
          {label}
          {required && (
            <span className="text-red-400 ml-0.5" aria-hidden="true">
              *
            </span>
          )}
        </label>

        <div className="relative">
          <input
            ref={ref}
            id={inputId}
            type={visible ? "text" : "password"}
            required={required}
            aria-invalid={!!error}
            aria-describedby={error ? `${inputId}-error` : undefined}
            className={`
              w-full rounded-xl border bg-white px-3.5 py-2.5 pr-10 text-sm text-[#334155]
              placeholder:text-slate-400 transition-all duration-150
              focus:outline-none focus:ring-2
              ${borderColor}
            `}
            {...props}
          />
          <button
            type="button"
            aria-label={visible ? "Ẩn mật khẩu" : "Hiển thị mật khẩu"}
            onClick={() => setVisible((v) => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded"
          >
            {visible ? (
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.75}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"
                />
              </svg>
            ) : (
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.75}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            )}
          </button>
        </div>

        {showStrength && strengthLevel && (
          <div className="flex items-center gap-2">
            <div className="flex-1 h-1 bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${strengthColors[strengthLevel]} ${barWidth[strengthLevel]}`}
              />
            </div>
            <span
              className={`text-xs font-medium ${strengthLabelColors[strengthLevel]}`}
            >
              Độ bảo mật: {strengthLabels[strengthLevel]}
            </span>
          </div>
        )}

        <div className="min-h-[18px]">
          {error && (
            <p
              id={`${inputId}-error`}
              role="alert"
              className="text-xs text-red-500 animate-[fadeIn_0.15s_ease]"
            >
              {error}
            </p>
          )}
        </div>
      </div>
    );
  },
);

PasswordInput.displayName = "PasswordInput";
export default PasswordInput;
