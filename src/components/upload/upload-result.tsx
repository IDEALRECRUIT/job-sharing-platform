"use client";

import React from "react";
import { CheckCircle, AlertCircle, FileSpreadsheet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { UploadResult } from "@/types";

interface UploadResultViewProps {
  result: UploadResult;
  onReset: () => void;
}

export function UploadResultView({ result, onReset }: UploadResultViewProps) {
  const isFullSuccess = result.failedRows === 0;

  return (
    <div className="space-y-6">
      <Card
        className={
          isFullSuccess ? "border-green-300 bg-green-50" : "border-yellow-300 bg-yellow-50"
        }
      >
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {isFullSuccess ? (
              <>
                <CheckCircle className="h-6 w-6 text-green-600" />
                <span className="text-green-800">
                  アップロード完了
                </span>
              </>
            ) : (
              <>
                <AlertCircle className="h-6 w-6 text-yellow-600" />
                <span className="text-yellow-800">
                  一部エラーあり
                </span>
              </>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-white rounded-lg">
              <FileSpreadsheet className="h-6 w-6 mx-auto mb-1 text-gray-500" />
              <p className="text-2xl font-bold">{result.totalRows}</p>
              <p className="text-sm text-gray-500">合計行数</p>
            </div>
            <div className="text-center p-4 bg-white rounded-lg">
              <CheckCircle className="h-6 w-6 mx-auto mb-1 text-green-500" />
              <p className="text-2xl font-bold text-green-600">
                {result.successRows}
              </p>
              <p className="text-sm text-gray-500">成功</p>
            </div>
            <div className="text-center p-4 bg-white rounded-lg">
              <AlertCircle className="h-6 w-6 mx-auto mb-1 text-red-500" />
              <p className="text-2xl font-bold text-red-600">
                {result.failedRows}
              </p>
              <p className="text-sm text-gray-500">失敗</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {result.errors.length > 0 && (
        <Card className="border-red-200">
          <CardHeader>
            <CardTitle className="text-lg text-red-800">
              エラー詳細
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 max-h-[300px] overflow-auto">
              {result.errors.map((err, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2 text-sm p-2 bg-red-50 rounded"
                >
                  <span className="font-medium text-red-700 whitespace-nowrap">
                    行 {err.row}:
                  </span>
                  <span className="text-red-600">{err.message}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="flex gap-3">
        <Button onClick={onReset}>
          新しいファイルをアップロード
        </Button>
        <a
          href="/jobs"
          className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium h-10 px-4 py-2 border border-input bg-background hover:bg-accent hover:text-accent-foreground transition-colors"
        >
          求人一覧を確認
        </a>
      </div>
    </div>
  );
}
