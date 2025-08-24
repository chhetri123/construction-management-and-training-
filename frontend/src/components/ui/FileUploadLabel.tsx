import React from "react";

interface FileUploadLabelProps {
  label: string;
  required?: boolean;
}

const FileUploadLabel: React.FC<FileUploadLabelProps> = ({
  label,
  required,
}) => {
  return (
    <label className="block text-left text-[2rem] font-normal mb-2 leading-tight">
      {label.startsWith("Upload") ? (
        <>
          <span className="text-[#F88F21] font-semibold">Upload</span>
          <span className="text-[#818181] font-normal">
            {label.replace("Upload", "")}
          </span>
        </>
      ) : (
        <span className="text-[#818181] font-normal">{label}</span>
      )}
      {required && <span className="text-red-500">*</span>}
    </label>
  );
};

export default FileUploadLabel;
