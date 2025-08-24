import { useState, useEffect } from "react";

export interface FileUploadProps {
  name: string;
  label: string;
  error?: string;
  required?: boolean;
  onFileChange: (file: File | null) => void;
  initialValue?: string; // Add support for initial URL/value
}

const FileUpload: React.FC<FileUploadProps> = ({
  name,
  label,
  error,
  required,
  onFileChange,
  initialValue,
}) => {
  const [fileName, setFileName] = useState<string>("");
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [fileType, setFileType] = useState<string>("");
  const [hasInitialValue, setHasInitialValue] = useState<boolean>(false);

  useEffect(() => {
    if (
      initialValue &&
      typeof initialValue === "string" &&
      initialValue.length > 0
    ) {
      setHasInitialValue(true);
      setPreviewUrl(initialValue);

      const urlParts = initialValue.split("/");
      const fileNameFromUrl = urlParts[urlParts.length - 1] || "Existing file";
      setFileName(fileNameFromUrl);
      if (initialValue.toLowerCase().includes(".pdf")) {
        setFileType("application/pdf");
      } else if (initialValue.match(/\.(jpg|jpeg|png|gif|webp)$/i)) {
        setFileType("image/jpeg");
      } else {
        setFileType("image/jpeg");
      }
    }
  }, [initialValue]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;

    if (file) {
      setFileName(file.name);
      setFileType(file.type);
      setHasInitialValue(false);

      // Create preview URL for images
      if (file.type.startsWith("image/")) {
        const url = URL.createObjectURL(file);
        setPreviewUrl(url);
      } else {
        setPreviewUrl("");
      }
    } else {
      setFileName("");
      setPreviewUrl("");
      setFileType("");
      setHasInitialValue(false);
    }

    onFileChange(file);
  };

  const handleRemove = () => {
    setFileName("");
    setPreviewUrl("");
    setFileType("");
    setHasInitialValue(false);
    onFileChange(null);

    // Clear the input
    const input = document.querySelector(
      `input[name="${name}"]`
    ) as HTMLInputElement;
    if (input) input.value = "";
  };

  const isImage = fileType.startsWith("image/");
  const isPDF = fileType === "application/pdf";
  const hasFile = fileName || hasInitialValue;

  return (
    <div className="flex flex-col gap-2">
      <label className="text-base font-medium text-[#A4A4A4]">
        {label} {required && "*"}
      </label>

      {/* File Upload Area */}
      <div className="relative">
        <input
          type="file"
          name={name}
          onChange={handleFileChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          accept=".jpg,.jpeg,.png,.pdf"
        />
        <div
          className={`flex h-14 w-full rounded-lg border ${
            error ? "border-[#FF7678]" : "border-[#41464B]"
          } bg-input px-4 py-6 text-base items-center justify-center cursor-pointer hover:bg-gray-50`}
        >
          <span className="text-[#A4A4A4]">
            {hasFile ? fileName : "Upload"}
          </span>
        </div>
      </div>

      {/* Preview Area */}
      {hasFile && (
        <div className="mt-2 p-3 border border-[#41464B] rounded-lg bg-[#121B24]">
          <div className="flex items-start gap-3">
            {/* Image Preview */}
            {isImage && previewUrl && (
              <div className="flex-shrink-0">
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="w-16 h-16 object-cover rounded border"
                  onError={(e) => {
                    // If image fails to load, hide the preview
                    e.currentTarget.style.display = "none";
                  }}
                />
              </div>
            )}

            {/* PDF Icon */}
            {isPDF && (
              <div className="flex-shrink-0 w-16 h-16 bg-red-100 rounded border flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-red-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                  />
                </svg>
              </div>
            )}

            {/* File Info */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                {fileName}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {hasInitialValue
                  ? "Existing file"
                  : fileType || "Unknown file type"}
              </p>
            </div>

            {/* Remove Button */}
            <button
              type="button"
              onClick={handleRemove}
              className="flex-shrink-0 p-1 text-gray-400 hover:text-red-500 transition-colors"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>
      )}

      {error && <span className="text-red-500 text-sm">{error}</span>}
    </div>
  );
};

export default FileUpload;
