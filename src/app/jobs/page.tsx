"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { JobCard } from "@/components/jobs/job-card";
import { JobSearch } from "@/components/jobs/job-search";
import type { JobPostingWithRelations } from "@/types";

interface FilterState {
  search: string;
  prefecture: string;
  industry: string;
  occupation: string;
  employmentType: string;
  remotePolicy: string;
  salaryMin: string;
  sort: string;
}

const defaultFilters: FilterState = {
  search: "",
  prefecture: "",
  industry: "",
  occupation: "",
  employmentType: "",
  remotePolicy: "",
  salaryMin: "",
  sort: "newest",
};

export default function JobsPage() {
  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const [jobs, setJobs] = useState<JobPostingWithRelations[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const fetchJobs = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.search) params.set("search", filters.search);
      if (filters.prefecture) params.set("prefecture", filters.prefecture);
      if (filters.industry) params.set("industry", filters.industry);
      if (filters.occupation) params.set("occupation", filters.occupation);
      if (filters.employmentType)
        params.set("employmentType", filters.employmentType);
      if (filters.remotePolicy)
        params.set("remotePolicy", filters.remotePolicy);
      if (filters.salaryMin) params.set("salaryMin", filters.salaryMin);
      if (filters.sort) params.set("sort", filters.sort);
      params.set("page", page.toString());
      params.set("limit", "20");

      const res = await fetch(`/api/jobs?${params.toString()}`);
      const data = await res.json();

      setJobs(data.jobs || []);
      setTotal(data.pagination?.total || 0);
      setTotalPages(data.pagination?.totalPages || 0);
    } catch (err) {
      console.error("Failed to fetch jobs:", err);
    } finally {
      setLoading(false);
    }
  }, [filters, page]);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  const handleFilterChange = useCallback((newFilters: FilterState) => {
    setFilters(newFilters);
    setPage(1); // Reset to first page on filter change
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <a href="/" className="font-bold text-xl text-gray-900">
            求人シェアリング
          </a>
          <nav className="flex items-center gap-4">
            <a
              href="/jobs"
              className="text-sm font-medium text-blue-600"
            >
              求人検索
            </a>
            <a
              href="/company/jobs/upload"
              className="text-sm font-medium text-gray-600 hover:text-gray-900"
            >
              求人アップロード
            </a>
          </nav>
        </div>
      </header>

      {/* Main */}
      <main className="container mx-auto px-4 py-6 max-w-5xl">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">求人検索</h1>

        {/* Search & Filters */}
        <JobSearch
          filters={filters}
          onFilterChange={handleFilterChange}
          total={total}
        />

        {/* Job list */}
        <div className="mt-6">
          {loading ? (
            <div className="flex justify-center py-16">
              <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
            </div>
          ) : jobs.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">
                条件に一致する求人が見つかりませんでした
              </p>
              <p className="text-gray-400 text-sm mt-2">
                検索条件を変更してお試しください
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {jobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-8">
            <Button
              variant="outline"
              size="sm"
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
            >
              前へ
            </Button>
            {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
              let pageNum: number;
              if (totalPages <= 7) {
                pageNum = i + 1;
              } else if (page <= 4) {
                pageNum = i + 1;
              } else if (page >= totalPages - 3) {
                pageNum = totalPages - 6 + i;
              } else {
                pageNum = page - 3 + i;
              }
              return (
                <Button
                  key={pageNum}
                  variant={pageNum === page ? "default" : "outline"}
                  size="sm"
                  onClick={() => setPage(pageNum)}
                >
                  {pageNum}
                </Button>
              );
            })}
            <Button
              variant="outline"
              size="sm"
              disabled={page >= totalPages}
              onClick={() => setPage(page + 1)}
            >
              次へ
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}
