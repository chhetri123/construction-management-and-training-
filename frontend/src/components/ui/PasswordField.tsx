import React, { useState } from "react";
import { useField } from "formik";
import { LockIcon, EyeIcon, EyeOffIcon } from "lucide-react";

interface PasswordFieldProps {
  label: string;
  name: string;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

export const PasswordField = ({
  label,
  name,
  placeholder = "••••••••••",
  disabled = false,
  className = "",
  ...props
}: PasswordFieldProps) => {
  const [field, meta] = useField(name);
  const [showPassword, setShowPassword] = useState(false);
  const hasError = meta.touched && meta.error;

  return (
    <div className={className}>
      <label htmlFor={name} className="block text-gray-700 font-bold mb-2">
        {label}
      </label>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <LockIcon className="w-5 h-5 text-gray-400" />
        </div>
        <input
          id={name}
          type={showPassword ? "text" : "password"}
          placeholder={placeholder}
          disabled={disabled}
          className={`block w-full pl-10 pr-10 py-4 border ${
            hasError
              ? "border-red-500 focus:ring-red-500"
              : "border-gray-200 focus:ring-blue-500"
          } rounded-lg bg-[#F4F4F4] text-[#818181] focus:outline-none focus:ring-1`}
          {...field}
          {...props}
        />
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="text-gray-400 hover:text-gray-600"
          >
            {showPassword ? (
              <EyeIcon className="w-5 h-5 text-gray-400" />
            ) : (
              <EyeOffIcon className="w-5 h-5 text-gray-400" />
            )}
          </button>
        </div>
      </div>
      {hasError && (
        <div className="text-red-500 text-sm mt-1">{meta.error}</div>
      )}
    </div>
  );
};
