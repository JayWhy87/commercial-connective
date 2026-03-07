"use client";

import { SelectHTMLAttributes, forwardRef } from "react";

type SelectOption = {
  value: string;
  label: string;
};

type SelectProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, "children"> & {
  label: string;
  options: SelectOption[];
  error?: string;
  placeholder?: string;
};

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, options, error, placeholder, className = "", id, ...props }, ref) => {
    const selectId = id || label.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor={selectId}
          className="text-sm font-medium text-midnight"
        >
          {label}
        </label>
        <select
          ref={ref}
          id={selectId}
          className={`bg-ghost-white text-midnight border border-gray-300 rounded-[--radius-card] px-4 py-3 font-[family-name:var(--font-body)] text-base transition-colors focus:outline-none focus:ring-2 focus:ring-electric-teal focus:border-transparent appearance-none cursor-pointer ${
            error ? "border-crimson ring-1 ring-crimson" : ""
          } ${className}`}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {error && (
          <p className="text-crimson text-sm mt-0.5">{error}</p>
        )}
      </div>
    );
  }
);

Select.displayName = "Select";
