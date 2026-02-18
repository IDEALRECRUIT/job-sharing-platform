"use client";

import React, { useCallback, useState } from "react";
import { Upload, FileSpreadsheet, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface FileUploadZoneProps {
  onFileSelect: (file: File) => void;
  accept?: string;
  maxSize?: number; // bytes
  selectedFile?: File | null;
  onClear?: () => void;
}

export function FileUploadZone({
  onFileSelect,
  accept = ".csv,.xlsx,.xls",
  maxSize = 5 * 1024 * 1024, // 5MB
  selectedFile,
  onClear,
}: FileUploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validateFile = useCallback(
    (file: File): boolean => {
      setError(null);
      const ext = file.name.toLowerCase().split(".").pop();
      if (!ext || !["csv", "xlsx", "xls"].includes(ext)) {
        setError("CSV (.csv) または Excel (.xlsx, .xls) ファイルを選択してください");
        return false;
      }
      if (file.size > maxSize) {
        setError(
          `ファイルサイズが大きすぎます（最大${Math.round(maxSize / 1024 / 1024)}MB）`
        );
        return false;
      }
      return true;
    },
    [maxSize]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file && validateFile(file)) {
        onFileSelect(file);
      }
    },
    [onFileSelect, validateFile]
  );

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file && validateFile(file)) {
        onFileSelect(file);
      }
      // Reset input so same file can be selected again
      e.target.value = "";
    },
    [onFileSelect, validateFile]
  );

  if (selectedFile) {
    return (
      <div className="border-2 border-green-300 bg-green-50 rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FileSpreadsheet className="h-8 w-8 text-green-600" />
            <div>
              <p className="font-medium text-green-800">{selectedFile.name}</p>
              <p className="text-sm text-green-600">
                {(selectedFile.size / 1024).toFixed(1)} KB
              </p>
            </div>
          </div>
          {onClear && (
            <button
              onClick={onClear}
              className="p-1 hover:bg-green-200 rounded-full transition-colors"
            >
              <X className="h-5 w-5 text-green-600" />
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={cn(
          "border-2 border-dashed rounded-lg p-12 text-center transition-colors cursor-pointer",
          isDragging
            ? "border-blue-500 bg-blue-50"
            : "border-gray-300 hover:border-gray-400 hover:bg-gray-50"
        )}
        onClick={() => document.getElementById("file-upload-input")?.click()}
      >
        <Upload className="h-12 w-12 mx-auto mb-4 text-gray-400" />
        <p className="text-lg font-medium text-gray-700 mb-1">
          ファイルをドラッグ＆ドロップ
        </p>
        <p className="text-sm text-gray-500 mb-4">
          またはクリックしてファイルを選択
        </p>
        <p className="text-xs text-gray-400">
          対応形式: CSV (.csv), Excel (.xlsx, .xls) / 最大5MB
        </p>
        <input
          id="file-upload-input"
          type="file"
          accept={accept}
          onChange={handleFileInput}
          className="hidden"
        />
      </div>
      {error && (
        <p className="mt-2 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
}
