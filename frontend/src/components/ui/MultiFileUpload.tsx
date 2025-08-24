import { useState, useEffect } from "react";

export interface MultiFileUploadProps {
  name: string;
  label: string;
  error?: string;
  required?: boolean;
  onFilesChange: (files: (File | string)[]) => void;
  initialValues?: (string | File)[];
  maxFiles?: number;
}

const MultiFileUpload: React.FC<MultiFileUploadProps> = ({
  name,
  label,
  error,
  required,
  onFilesChange,
  initialValues = [],
  maxFiles = 5,
}) => {
  const [files, setFiles] = useState<(File | string)[]>(initialValues);
  const [previews, setPreviews] = useState<
    { url: string; type: string; name: string; isExisting: boolean }[]
  >([]);

  useEffect(() => {
    // Initialize previews from initial values
    const initialPreviews = initialValues.map((file, index) => {
      if (typeof file === "string") {
        // Existing file URL
        const urlParts = file.split("/");
        const fileName =
          urlParts[urlParts.length - 1] || `Existing file ${index + 1}`;
        return {
          url: file,
          type: file.toLowerCase().includes(".pdf")
            ? "application/pdf"
            : "image/jpeg",
          name: fileName,
          isExisting: true,
        };
      } else {
        // File object
        return {
          url: URL.createObjectURL(file),
          type: file.type,
          name: file.name,
          isExisting: false,
        };
      }
    });
    setPreviews(initialPreviews);
    setFiles(initialValues);
  }, [initialValues]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);

    if (files.length + selectedFiles.length > maxFiles) {
      alert(`You can only upload up to ${maxFiles} files`);
      return;
    }

    const newFiles = [...files, ...selectedFiles];
    setFiles(newFiles);

    // Create new previews for added files
    const newPreviews = selectedFiles.map((file) => ({
      url: URL.createObjectURL(file),
      type: file.type,
      name: file.name,
      isExisting: false,
    }));

    setPreviews([...previews, ...newPreviews]);
    onFilesChange(newFiles);

    // Clear the input
    e.target.value = "";
  };

  const handleRemoveFile = (index: number) => {
    const newFiles = files.filter((_, i) => i !== index);
    const newPreviews = previews.filter((_, i) => i !== index);

    // Revoke object URL for File objects to prevent memory leaks
    if (!previews[index].isExisting) {
      URL.revokeObjectURL(previews[index].url);
    }

    setFiles(newFiles);
    setPreviews(newPreviews);
    onFilesChange(newFiles);
  };

  const remainingSlots = maxFiles - files.length;

  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-black-80">
        {label} {required && "*"} ({files.length}/{maxFiles})
      </label>

      {/* Upload Area */}
      {remainingSlots > 0 && (
        <div className="relative">
          <input
            type="file"
            name={name}
            onChange={handleFileChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            accept=".jpg,.jpeg,.png,.pdf"
            multiple={remainingSlots > 1}
          />
          <div
            className={`flex h-14 w-full rounded-lg border ${
              error ? "border-[#FF7678]" : "border-gray-300"
            } bg-input px-4 py-6 text-base items-center justify-center cursor-pointer hover:bg-gray-50`}
          >
            <span className="text-black-80">
              Upload files ({remainingSlots} remaining)
            </span>
          </div>
        </div>
      )}

      {/* Files Preview */}
      {files.length > 0 && (
        <div className="space-y-2">
          {previews.map((preview, index) => (
            <div
              key={index}
              className="p-3 border border-gray-200 rounded-lg bg-gray-50"
            >
              <div className="flex items-start gap-3">
                {/* Image Preview */}
                {preview.type.startsWith("image/") && (
                  <div className="flex-shrink-0">
                    <img
                      src={preview.url}
                      alt={`Preview ${index + 1}`}
                      className="w-16 h-16 object-cover rounded border"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  </div>
                )}

                {/* PDF Icon */}
                {preview.type === "application/pdf" && (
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
                    {preview.name}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {preview.isExisting ? "Existing file" : preview.type}
                  </p>
                </div>

                {/* Remove Button */}
                <button
                  type="button"
                  onClick={() => handleRemoveFile(index)}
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
          ))}
        </div>
      )}

      {error && <span className="text-red-500 text-sm">{error}</span>}
    </div>
  );
};

export default MultiFileUpload;
