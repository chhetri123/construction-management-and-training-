import React from "react";
import { useField } from "formik";
import { LucideIcon } from "lucide-react";

interface TextFieldProps {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  icon?: LucideIcon;
  endIcon?: React.ReactNode;
  disabled?: boolean;
  className?: string;
}

export const TextField = ({
  label,
  name,
  type = "text",
  placeholder,
  icon: Icon,
  endIcon,
  disabled = false,
  className = "",
  ...props
}: TextFieldProps) => {
  const [field, meta] = useField(name);
  const hasError = meta.touched && meta.error;

  return (
    <div className={className}>
      <label htmlFor={name} className="block text-gray-700 font-bold mb-2">
        {label}
      </label>
      <div className="relative">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Icon className="w-5 h-5 text-gray-400" />
          </div>
        )}
        <input
          id={name}
          type={type}
          placeholder={placeholder}
          disabled={disabled}
          className={`block w-full ${Icon ? "pl-10" : "pl-3"} pr-${
            endIcon ? "10" : "3"
          } py-4 border ${
            hasError
              ? "border-red-500 focus:ring-red-500"
              : "border-gray-200 focus:ring-blue-500"
          } rounded-lg bg-[#F4F4F4] text-[#818181] focus:outline-none focus:ring-1`}
          {...field}
          {...props}
        />
        {endIcon && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
            {endIcon}
          </div>
        )}
      </div>
      {hasError && (
        <div className="text-red-500 text-sm mt-1">{meta.error}</div>
      )}
    </div>
  );
};
