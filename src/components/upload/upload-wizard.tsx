"use client";

import React, { useState, useCallback } from "react";
import { Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileUploadZone } from "./file-upload-zone";
import { UploadPreviewTable } from "./upload-preview-table";
import { UploadResultView } from "./upload-result";
import { parseCsvFile } from "@/lib/parsers/csv-parser";
import { parseExcelFile } from "@/lib/parsers/excel-parser";
import { jobPostingRowSchema } from "@/lib/validators/job-posting";
import type { ValidatedRow, UploadResult } from "@/types";

type Stage = "select" | "validating" | "preview" | "importing" | "complete";

interface UploadWizardProps {
  companyId: string;
}

export function UploadWizard({ companyId }: UploadWizardProps) {
  const [stage, setStage] = useState<Stage>("select");
  const [file, setFile] = useState<File | null>(null);
  const [validatedRows, setValidatedRows] = useState<ValidatedRow[]>([]);
  const [result, setResult] = useState<UploadResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = useCallback(async (selectedFile: File) => {
    setFile(selectedFile);
    setError(null);
    setStage("validating");

    try {
      // Parse file based on extension
      const ext = selectedFile.name.toLowerCase().split(".").pop();
      let parsed;
      if (ext === "csv") {
        parsed = await parseCsvFile(selectedFile);
      } else {
        parsed = await parseExcelFile(selectedFile);
      }

      if (parsed.data.length === 0) {
        setError("ファイルにデータが含まれていません");
        setStage("select");
        return;
      }

      if (parsed.data.length > 500) {
        setError("1回のアップロードは500行までです。ファイルを分割してください。");
        setStage("select");
        return;
      }

      // Validate each row
      const validated: ValidatedRow[] = parsed.data.map((row, index) => {
        const result = jobPostingRowSchema.safeParse(row);
        if (result.success) {
          return {
            rowNumber: index + 1,
            data: row,
            isValid: true,
            errors: [],
          };
        } else {
          return {
            rowNumber: index + 1,
            data: row,
            isValid: false,
            errors: result.error.issues.map((issue) => ({
              field: issue.path.join("."),
              message: issue.message,
            })),
          };
        }
      });

      setValidatedRows(validated);
      setStage("preview");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "ファイルの読み込みに失敗しました"
      );
      setStage("select");
    }
  }, []);

  const handleRemoveRow = useCallback((rowNumber: number) => {
    setValidatedRows((prev) => prev.filter((r) => r.rowNumber !== rowNumber));
  }, []);

  const handleImport = useCallback(async () => {
    const validRows = validatedRows.filter((r) => r.isValid);
    if (validRows.length === 0) return;

    setStage("importing");
    setError(null);

    try {
      const response = await fetch("/api/jobs/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rows: validRows.map((r) => r.data),
          companyId,
          fileName: file?.name || "upload.csv",
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "アップロードに失敗しました");
      }

      const uploadResult: UploadResult = await response.json();
      setResult(uploadResult);
      setStage("complete");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "アップロードに失敗しました"
      );
      setStage("preview");
    }
  }, [validatedRows, companyId, file]);

  const handleReset = useCallback(() => {
    setFile(null);
    setValidatedRows([]);
    setResult(null);
    setError(null);
    setStage("select");
  }, []);

  return (
    <div className="space-y-6">
      {/* Step indicator */}
      <div className="flex items-center gap-2 text-sm">
        <StepIndicator
          step={1}
          label="ファイル選択"
          active={stage === "select" || stage === "validating"}
          completed={
            stage === "preview" ||
            stage === "importing" ||
            stage === "complete"
          }
        />
        <div className="h-px w-8 bg-gray-300" />
        <StepIndicator
          step={2}
          label="プレビュー"
          active={stage === "preview"}
          completed={stage === "importing" || stage === "complete"}
        />
        <div className="h-px w-8 bg-gray-300" />
        <StepIndicator
          step={3}
          label="完了"
          active={stage === "complete"}
          completed={false}
        />
      </div>

      {/* Template download */}
      {stage === "select" && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">テンプレートをダウンロード</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              テンプレートをダウンロードして、求人情報を入力してからアップロードしてください。
            </p>
            <div className="flex gap-3">
              <a
                href="/api/jobs/upload/template?format=csv"
                download
                className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium h-9 px-3 border border-input bg-background hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <Download className="h-4 w-4 mr-2" />
                CSVテンプレート
              </a>
              <a
                href="/api/jobs/upload/template?format=xlsx"
                download
                className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium h-9 px-3 border border-input bg-background hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <Download className="h-4 w-4 mr-2" />
                Excelテンプレート
              </a>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Error message */}
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Stage: File selection */}
      {(stage === "select" || stage === "validating") && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">
              ファイルをアップロード
            </CardTitle>
          </CardHeader>
          <CardContent>
            {stage === "validating" ? (
              <div className="flex flex-col items-center py-12">
                <Loader2 className="h-12 w-12 animate-spin text-blue-500 mb-4" />
                <p className="text-gray-600">ファイルを解析中...</p>
              </div>
            ) : (
              <FileUploadZone
                onFileSelect={handleFileSelect}
                selectedFile={file}
                onClear={handleReset}
              />
            )}
          </CardContent>
        </Card>
      )}

      {/* Stage: Preview */}
      {stage === "preview" && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">
              データプレビュー - {file?.name}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <UploadPreviewTable
              rows={validatedRows}
              onRemoveRow={handleRemoveRow}
            />
            <div className="flex gap-3 mt-6">
              <Button
                onClick={handleImport}
                disabled={validatedRows.filter((r) => r.isValid).length === 0}
              >
                {validatedRows.filter((r) => r.isValid).length}件をインポート
              </Button>
              <Button variant="outline" onClick={handleReset}>
                キャンセル
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stage: Importing */}
      {stage === "importing" && (
        <Card>
          <CardContent className="py-12">
            <div className="flex flex-col items-center">
              <Loader2 className="h-12 w-12 animate-spin text-blue-500 mb-4" />
              <p className="text-gray-600">
                求人データをインポート中...
              </p>
              <p className="text-sm text-gray-400 mt-1">
                しばらくお待ちください
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stage: Complete */}
      {stage === "complete" && result && (
        <UploadResultView result={result} onReset={handleReset} />
      )}
    </div>
  );
}

function StepIndicator({
  step,
  label,
  active,
  completed,
}: {
  step: number;
  label: string;
  active: boolean;
  completed: boolean;
}) {
  return (
    <div className="flex items-center gap-2">
      <div
        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
          completed
            ? "bg-green-500 text-white"
            : active
            ? "bg-blue-500 text-white"
            : "bg-gray-200 text-gray-500"
        }`}
      >
        {completed ? "✓" : step}
      </div>
      <span
        className={`${
          active ? "text-blue-600 font-medium" : "text-gray-500"
        }`}
      >
        {label}
      </span>
    </div>
  );
}
