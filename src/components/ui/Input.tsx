"use client";

import { InputHTMLAttributes, forwardRef } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  tooltip?: string;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, tooltip, className = "", id, ...props }, ref) => {
    const inputId = id || label.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor={inputId}
          className="text-sm font-medium text-midnight flex items-center gap-1.5"
        >
          {label}
          {tooltip && (
            <span
              className="text-slate-grey cursor-help"
              title={tooltip}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
            </span>
          )}
        </label>
        <input
          ref={ref}
          id={inputId}
          className={`bg-ghost-white text-midnight border border-gray-300 rounded-[--radius-card] px-4 py-3 font-[family-name:var(--font-body)] text-base transition-colors focus:outline-none focus:ring-2 focus:ring-electric-teal focus:border-transparent placeholder:text-slate-grey ${
            error ? "border-crimson ring-1 ring-crimson" : ""
          } ${className}`}
          {...props}
        />
        {error && (
          <p className="text-crimson text-sm mt-0.5">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
