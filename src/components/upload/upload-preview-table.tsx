"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { X, CheckCircle, AlertCircle } from "lucide-react";
import { CSV_HEADER_LABELS } from "@/lib/validators/job-posting";
import type { ValidatedRow } from "@/types";

interface UploadPreviewTableProps {
  rows: ValidatedRow[];
  onRemoveRow: (rowNumber: number) => void;
  displayColumns?: string[];
}

const DEFAULT_COLUMNS = [
  "title",
  "employmentType",
  "salaryMin",
  "salaryMax",
  "prefecture",
  "remotePolicy",
  "fee",
];

export function UploadPreviewTable({
  rows,
  onRemoveRow,
  displayColumns = DEFAULT_COLUMNS,
}: UploadPreviewTableProps) {
  const validCount = rows.filter((r) => r.isValid).length;
  const invalidCount = rows.length - validCount;

  return (
    <div>
      <div className="flex items-center gap-4 mb-4">
        <Badge variant="success" className="text-sm">
          <CheckCircle className="h-3 w-3 mr-1" />
          有効: {validCount}件
        </Badge>
        {invalidCount > 0 && (
          <Badge variant="destructive" className="text-sm">
            <AlertCircle className="h-3 w-3 mr-1" />
            エラー: {invalidCount}件
          </Badge>
        )}
        <span className="text-sm text-gray-500">
          合計 {rows.length}件
        </span>
      </div>

      <div className="border rounded-lg overflow-auto max-h-[500px]">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 sticky top-0">
            <tr>
              <th className="px-3 py-2 text-left font-medium text-gray-600 w-10">
                #
              </th>
              <th className="px-3 py-2 text-left font-medium text-gray-600 w-16">
                状態
              </th>
              {displayColumns.map((col) => (
                <th
                  key={col}
                  className="px-3 py-2 text-left font-medium text-gray-600"
                >
                  {CSV_HEADER_LABELS[col] || col}
                </th>
              ))}
              <th className="px-3 py-2 text-left font-medium text-gray-600 w-20">
                操作
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={row.rowNumber}
                className={cn(
                  "border-t",
                  row.isValid
                    ? "hover:bg-gray-50"
                    : "bg-red-50 hover:bg-red-100"
                )}
              >
                <td className="px-3 py-2 text-gray-500">{row.rowNumber}</td>
                <td className="px-3 py-2">
                  {row.isValid ? (
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  ) : (
                    <AlertCircle className="h-4 w-4 text-red-500" />
                  )}
                </td>
                {displayColumns.map((col) => (
                  <td key={col} className="px-3 py-2 max-w-[200px] truncate">
                    {row.data[col] || "-"}
                  </td>
                ))}
                <td className="px-3 py-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onRemoveRow(row.rowNumber)}
                    className="h-7 w-7 p-0"
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Error details */}
      {invalidCount > 0 && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
          <h4 className="font-medium text-red-800 mb-2">エラー詳細</h4>
          <div className="space-y-2 max-h-[200px] overflow-auto">
            {rows
              .filter((r) => !r.isValid)
              .map((row) => (
                <div key={row.rowNumber} className="text-sm">
                  <span className="font-medium text-red-700">
                    行 {row.rowNumber}:
                  </span>
                  <ul className="ml-4 list-disc">
                    {row.errors.map((err, i) => (
                      <li key={i} className="text-red-600">
                        {CSV_HEADER_LABELS[err.field] || err.field}:{" "}
                        {err.message}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
