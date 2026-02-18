"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Search, X, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { employmentTypeLabels, remotePolicyLabels } from "@/lib/utils";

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

interface Prefecture {
  id: string;
  name: string;
  region: string;
}

interface Category {
  id: string;
  name: string;
  code: string;
}

interface JobSearchProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  total: number;
}

export function JobSearch({ filters, onFilterChange, total }: JobSearchProps) {
  const [prefectures, setPrefectures] = useState<Prefecture[]>([]);
  const [industries, setIndustries] = useState<Category[]>([]);
  const [occupations, setOccupations] = useState<Category[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [searchInput, setSearchInput] = useState(filters.search);

  // Fetch reference data
  useEffect(() => {
    fetch("/api/prefectures")
      .then((r) => r.json())
      .then((data) => setPrefectures(data.prefectures || []))
      .catch(() => {});

    fetch("/api/jobs/filters")
      .then((r) => r.json())
      .then((data) => {
        setIndustries(data.industries || []);
        setOccupations(data.occupations || []);
      })
      .catch(() => {});
  }, []);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchInput !== filters.search) {
        onFilterChange({ ...filters, search: searchInput });
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput, filters, onFilterChange]);

  const updateFilter = useCallback(
    (key: keyof FilterState, value: string) => {
      onFilterChange({ ...filters, [key]: value });
    },
    [filters, onFilterChange]
  );

  const clearAllFilters = useCallback(() => {
    setSearchInput("");
    onFilterChange({
      search: "",
      prefecture: "",
      industry: "",
      occupation: "",
      employmentType: "",
      remotePolicy: "",
      salaryMin: "",
      sort: "newest",
    });
  }, [onFilterChange]);

  const activeFilterCount = [
    filters.prefecture,
    filters.industry,
    filters.occupation,
    filters.employmentType,
    filters.remotePolicy,
    filters.salaryMin,
  ].filter(Boolean).length;

  // Group prefectures by region
  const prefByRegion: Record<string, Prefecture[]> = {};
  for (const p of prefectures) {
    if (!prefByRegion[p.region]) prefByRegion[p.region] = [];
    prefByRegion[p.region].push(p);
  }

  return (
    <div className="space-y-4">
      {/* Search bar */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="キーワードで検索（職種名、スキル、企業名など）"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button
          variant="outline"
          onClick={() => setShowFilters(!showFilters)}
          className="relative"
        >
          <SlidersHorizontal className="h-4 w-4 mr-2" />
          フィルタ
          {activeFilterCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-blue-500 text-white text-xs rounded-full flex items-center justify-center">
              {activeFilterCount}
            </span>
          )}
        </Button>
      </div>

      {/* Filter panel */}
      {showFilters && (
        <div className="border rounded-lg p-4 bg-gray-50 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Prefecture */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                勤務地
              </label>
              <select
                value={filters.prefecture}
                onChange={(e) => updateFilter("prefecture", e.target.value)}
                className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
              >
                <option value="">すべて</option>
                {Object.entries(prefByRegion).map(([region, prefs]) => (
                  <optgroup key={region} label={region}>
                    {prefs.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            {/* Industry */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                業種
              </label>
              <select
                value={filters.industry}
                onChange={(e) => updateFilter("industry", e.target.value)}
                className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
              >
                <option value="">すべて</option>
                {industries.map((i) => (
                  <option key={i.id} value={i.id}>
                    {i.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Occupation */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                職種
              </label>
              <select
                value={filters.occupation}
                onChange={(e) => updateFilter("occupation", e.target.value)}
                className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
              >
                <option value="">すべて</option>
                {occupations.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Employment Type */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                雇用形態
              </label>
              <select
                value={filters.employmentType}
                onChange={(e) => updateFilter("employmentType", e.target.value)}
                className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
              >
                <option value="">すべて</option>
                {Object.entries(employmentTypeLabels).map(([key, label]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            {/* Remote Policy */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                リモートワーク
              </label>
              <select
                value={filters.remotePolicy}
                onChange={(e) => updateFilter("remotePolicy", e.target.value)}
                className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
              >
                <option value="">すべて</option>
                {Object.entries(remotePolicyLabels).map(([key, label]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            {/* Salary */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                最低年収
              </label>
              <select
                value={filters.salaryMin}
                onChange={(e) => updateFilter("salaryMin", e.target.value)}
                className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
              >
                <option value="">指定なし</option>
                <option value="3000000">300万円以上</option>
                <option value="4000000">400万円以上</option>
                <option value="5000000">500万円以上</option>
                <option value="6000000">600万円以上</option>
                <option value="8000000">800万円以上</option>
                <option value="10000000">1000万円以上</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Active filters & results count */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm text-gray-600">
            検索結果: <strong>{total}</strong>件
          </span>
          {activeFilterCount > 0 && (
            <>
              <span className="text-gray-300">|</span>
              <button
                onClick={clearAllFilters}
                className="text-sm text-blue-600 hover:underline"
              >
                フィルタをクリア
              </button>
            </>
          )}
        </div>

        {/* Sort */}
        <select
          value={filters.sort}
          onChange={(e) => updateFilter("sort", e.target.value)}
          className="h-9 rounded-md border border-input bg-background px-3 text-sm"
        >
          <option value="newest">新着順</option>
          <option value="salary_desc">年収が高い順</option>
          <option value="salary_asc">年収が低い順</option>
        </select>
      </div>

      {/* Active filter badges */}
      {activeFilterCount > 0 && (
        <div className="flex flex-wrap gap-2">
          {filters.prefecture && (
            <Badge variant="secondary" className="gap-1">
              {prefectures.find((p) => p.id === filters.prefecture)?.name}
              <X
                className="h-3 w-3 cursor-pointer"
                onClick={() => updateFilter("prefecture", "")}
              />
            </Badge>
          )}
          {filters.industry && (
            <Badge variant="secondary" className="gap-1">
              {industries.find((i) => i.id === filters.industry)?.name}
              <X
                className="h-3 w-3 cursor-pointer"
                onClick={() => updateFilter("industry", "")}
              />
            </Badge>
          )}
          {filters.occupation && (
            <Badge variant="secondary" className="gap-1">
              {occupations.find((o) => o.id === filters.occupation)?.name}
              <X
                className="h-3 w-3 cursor-pointer"
                onClick={() => updateFilter("occupation", "")}
              />
            </Badge>
          )}
          {filters.employmentType && (
            <Badge variant="secondary" className="gap-1">
              {employmentTypeLabels[filters.employmentType]}
              <X
                className="h-3 w-3 cursor-pointer"
                onClick={() => updateFilter("employmentType", "")}
              />
            </Badge>
          )}
          {filters.remotePolicy && (
            <Badge variant="secondary" className="gap-1">
              {remotePolicyLabels[filters.remotePolicy]}
              <X
                className="h-3 w-3 cursor-pointer"
                onClick={() => updateFilter("remotePolicy", "")}
              />
            </Badge>
          )}
          {filters.salaryMin && (
            <Badge variant="secondary" className="gap-1">
              {Math.round(parseInt(filters.salaryMin) / 10000)}万円〜
              <X
                className="h-3 w-3 cursor-pointer"
                onClick={() => updateFilter("salaryMin", "")}
              />
            </Badge>
          )}
        </div>
      )}
    </div>
  );
}
