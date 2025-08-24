import { cn } from "@/lib/utils";
import { Field, ErrorMessage } from "formik";

interface FormTextAreaProps {
  name: string;
  placeholder: string;
  className?: string;
  label?: string;
  error?: boolean;
}

export const FormTextArea = ({
  name,
  placeholder,
  className = "",
  label,
  error,
}: FormTextAreaProps) => {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-black-80">
          {label}
        </label>
      )}
      <Field
        as="textarea"
        name={name}
        placeholder={placeholder}
        rows={8}
        className={cn(
          "w-full px-4 py-3 rounded-3xl border focus:outline-none focus:none",
          error ? "border-[#FF7678]" : "border-[#BCBCBC]",
          className
        )}
      />
      <ErrorMessage
        name={name}
        component="p"
        className="text-red-500 text-sm"
      />
    </div>
  );
};
