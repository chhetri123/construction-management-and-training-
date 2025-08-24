import { Field, ErrorMessage } from "formik";
import { Input } from "@/components/ui/Input";
import { cn } from "@/lib/utils";

interface FormInputProps {
  name: string;
  type: string;
  placeholder: string;
  className?: string;
}

export const FormInput = ({
  name,
  type,
  placeholder,
  className = "",
}: FormInputProps) => {
  return (
    <div className="space-y-2 relative">
      <Field
        type={type}
        name={name}
        placeholder={placeholder}
        min={
          type === "date" ? new Date().toISOString().split("T")[0] : undefined
        }
        className={cn(
          `w-full px-4 py-4 rounded-full border-1 border-[#BCBCBC] focus:outline-none focus:none placeholder:text-black-80 pl-6`,
          className
        )}
      />
      <ErrorMessage
        name={name}
        component="p"
        className="text-red-500 text-sm text-center absolute bottom-[-20px] left-0 right-0 inset-x-0"
      />
    </div>
  );
};
