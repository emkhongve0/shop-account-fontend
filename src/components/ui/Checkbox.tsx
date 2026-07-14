import { type InputHTMLAttributes, type ReactNode } from "react";

interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
  label: ReactNode;
}

export default function Checkbox({
  label,
  id,
  className = "",
  ...props
}: CheckboxProps) {
  const checkId = id ?? "checkbox";
  return (
    <div className="flex items-center gap-2.5">
      <div className="relative flex items-center">
        <input
          type="checkbox"
          id={checkId}
          className={`
            peer h-4 w-4 cursor-pointer appearance-none rounded-[5px] border border-slate-300
            bg-white transition-all duration-150
            checked:border-[#2563EB] checked:bg-[#2563EB]
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-1
            hover:border-[#2563EB]
            ${className}
          `}
          {...props}
        />
        <svg
          className="absolute left-0.5 top-0.5 w-3 h-3 text-white opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity duration-150"
          fill="none"
          viewBox="0 0 12 12"
        >
          <path
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M2 6l3 3 5-5"
          />
        </svg>
      </div>
      <label
        htmlFor={checkId}
        className="text-sm text-[#334155] cursor-pointer select-none"
      >
        {label}
      </label>
    </div>
  );
}
