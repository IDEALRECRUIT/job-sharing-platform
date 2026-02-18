"use client";

import React, { useState, useEffect } from "react";
import { Shield } from "lucide-react";
import { UploadWizard } from "@/components/upload/upload-wizard";
import type { Company } from "@/types";

export default function AdminJobUploadPage() {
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
              className="text-sm font-medium text-gray-600 hover:text-gray-900"
            >
              求人アップロード
            </a>
            <a
              href="/admin/jobs/upload"
              className="text-sm font-medium text-blue-600"
            >
              管理者アップロード
            </a>
          </nav>
        </div>
      </header>

      {/* Main */}
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="flex items-center gap-2 mb-2">
          <Shield className="h-6 w-6 text-blue-600" />
          <h1 className="text-2xl font-bold text-gray-900">
            管理者 - 求人一括登録
          </h1>
        </div>
        <p className="text-gray-500 mb-6">
          管理者権限で任意の企業に対して求人を一括登録できます。
          企業を選択してからファイルをアップロードしてください。
        </p>

        {loading ? (
          <div className="text-gray-400 py-8 text-center">読み込み中...</div>
        ) : companies.length === 0 ? (
          <div className="text-red-500 py-8 text-center">
            企業データが見つかりません。先にシードデータを投入してください。
          </div>
        ) : (
          <>
            <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <label className="text-sm font-medium text-blue-800 mb-2 block">
                登録先企業を選択（管理者モード）
              </label>
              <select
                value={selectedCompanyId}
                onChange={(e) => setSelectedCompanyId(e.target.value)}
                className="w-full max-w-md h-10 rounded-md border border-blue-300 bg-white px-3 text-sm"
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
