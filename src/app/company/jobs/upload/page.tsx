"use client";

import React, { useState, useEffect } from "react";
import { UploadWizard } from "@/components/upload/upload-wizard";
import type { Company } from "@/types";

export default function CompanyJobUploadPage() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string>("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/companies")
      .then((r) => r.json())
      .then((data) => {
        const list = data.companies || [];
        setCompanies(list);
        if (list.length > 0) {
          setSelectedCompanyId(list[0].id);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <a href="/" className="font-bold text-xl text-gray-900">
            求人シェアリング
          </a>
          <nav className="flex items-center gap-4">
            <a
              href="/jobs"
              className="text-sm font-medium text-gray-600 hover:text-gray-900"
            >
              求人検索
            </a>
            <a
              href="/company/jobs/upload"
              className="text-sm font-medium text-blue-600"
            >
              求人アップロード
            </a>
          </nav>
        </div>
      </header>

      {/* Main */}
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          求人一括登録
        </h1>
        <p className="text-gray-500 mb-6">
          CSVまたはExcelファイルから求人情報を一括で登録できます。
          テンプレートをダウンロードして必要事項を入力し、アップロードしてください。
        </p>

        {/* Company selector */}
        {loading ? (
          <div className="text-gray-400 py-8 text-center">読み込み中...</div>
        ) : companies.length === 0 ? (
          <div className="text-red-500 py-8 text-center">
            企業データが見つかりません。先にシードデータを投入してください。
          </div>
        ) : (
          <>
            <div className="mb-6">
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                登録先企業を選択
              </label>
              <select
                value={selectedCompanyId}
                onChange={(e) => setSelectedCompanyId(e.target.value)}
                className="w-full max-w-md h-10 rounded-md border border-input bg-background px-3 text-sm"
              >
                {companies.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            {selectedCompanyId && (
              <UploadWizard companyId={selectedCompanyId} />
            )}
          </>
        )}
      </main>
    </div>
  );
}
