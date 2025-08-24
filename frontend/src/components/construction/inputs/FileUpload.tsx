import { useState, useRef } from "react";
import { X, FileIcon, Trash2, Upload } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-hot-toast";

interface FileUploadProps {
  value: File[];
  onChange: (files: File[]) => void;
  error?: string;
  touched?: boolean;
  maxFileSize?: number; // in MB
  acceptedFileTypes?: string[];
}

interface UploadingFile {
  file: File;
  progress: number;
}

export const FileUpload = ({
  value = [],
  onChange,
  error,
  touched,
  maxFileSize = 10, // 10MB default
  acceptedFileTypes = [".pdf", ".doc", ".docx", ".jpg", ".jpeg", ".png"],
}: FileUploadProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadingFiles, setUploadingFiles] = useState<UploadingFile[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    handleFiles(files);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleFiles = async (files: File[]) => {
    const validFiles = files.filter((file) => {
      const isValidType = acceptedFileTypes.some((type) =>
        file.name.toLowerCase().endsWith(type.toLowerCase())
      );
      const isValidSize = file.size <= maxFileSize * 1024 * 1024;
      return isValidType && isValidSize;
    });

    if (validFiles.length !== files.length) {
      toast.error("Invalid file type or size");
    }

    // Simulate upload progress for each file
    const newUploadingFiles = validFiles.map((file) => ({
      file,
      progress: 0,
    }));

    setUploadingFiles((prev) => [...prev, ...newUploadingFiles]);

    // Simulate upload progress
    for (const uploadingFile of newUploadingFiles) {
      for (let progress = 0; progress <= 100; progress += 10) {
        await new Promise((resolve) => setTimeout(resolve, 100));
        setUploadingFiles((prev) =>
          prev.map((f) =>
            f.file === uploadingFile.file ? { ...f, progress } : f
          )
        );
      }
    }

    // Add to value after upload complete
    onChange([...value, ...validFiles]);
    setUploadingFiles((prev) =>
      prev.filter((f) => !validFiles.includes(f.file))
    );
  };

  const removeFile = (fileToRemove: File) => {
    onChange(value.filter((file) => file !== fileToRemove));
  };

  return (
    <div className="w-full">
      <div
        className={`relative border-2 border-dashed rounded-2xl p-4 transition-all ${
          isDragging
            ? "border-[#F88F21] bg-[#F88F21]/5"
            : "border-gray-300 hover:border-gray-400"
        }`}
        onDragEnter={handleDragEnter}
        onDragOver={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          className="hidden"
          onChange={handleFileInput}
          accept={acceptedFileTypes.join(",")}
        />

        <div className="flex flex-col items-center justify-center gap-4">
          <div className="p-4 rounded-full bg-gray-100">
            <FileIcon className="w-6 h-6 text-gray-500" />
          </div>
          <div className="text-center">
            <p className="text-base font-medium">
              Drag & drop or click to choose files
            </p>
            <p className="text-sm text-gray-500 mt-1">
              Max file size: {maxFileSize}MB
            </p>
          </div>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="px-6 py-2 bg-white border border-gray-300 rounded-full hover:bg-gray-50 transition-colors text-sm"
          >
            Choose Files
          </button>
        </div>
      </div>

      {/* Uploading Files */}
      <AnimatePresence>
        {uploadingFiles.map(({ file, progress }, index) => (
          <motion.div
            key={`uploading-${file.name}-${index}`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1 bg-gray-50 rounded-lg p-4"
          >
            <div className="flex items-center gap-4">
              <Upload className="w-5 h-5 text-[#F88F21] animate-bounce" />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{file.name}</span>
                  <span className="text-sm text-gray-500">{progress}%</span>
                </div>
                <div className="mt-2 h-1 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#F88F21] transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Uploaded Files */}
      <AnimatePresence>
        {value.map((file, index) => (
          <motion.div
            key={`${file.name}-${index}`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1 bg-white border border-gray-200 rounded-lg p-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileIcon className="w-5 h-5 text-gray-500" />
                <span className="text-sm font-medium">{file.name}</span>
              </div>
              <button
                type="button"
                onClick={() => removeFile(file)}
                className="p-1 hover:bg-gray-100 rounded-full transition-colors"
              >
                <Trash2 className="w-4 h-4 text-gray-500" />
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {error && touched && (
        <div className="text-red-500 text-sm mt-2">{error}</div>
      )}
    </div>
  );
};
