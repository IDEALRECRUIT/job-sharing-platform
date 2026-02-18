"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  MapPin,
  Banknote,
  Building2,
  Wifi,
  Briefcase,
} from "lucide-react";
import {
  formatSalary,
  employmentTypeLabels,
  remotePolicyLabels,
} from "@/lib/utils";
import type { JobPostingWithRelations } from "@/types";

interface JobCardProps {
  job: JobPostingWithRelations;
}

export function JobCard({ job }: JobCardProps) {
  const skills: string[] = job.skills ? JSON.parse(job.skills) : [];

  return (
    <Card className="hover:shadow-md transition-shadow cursor-pointer">
      <CardContent className="p-5">
        <div className="flex gap-4">
          {/* Company logo */}
          <div className="flex-shrink-0">
            {job.company.logoUrl ? (
              <img
                src={job.company.logoUrl}
                alt={job.company.name}
                className="w-12 h-12 rounded-lg object-cover"
              />
            ) : (
              <div className="w-12 h-12 rounded-lg bg-gray-200 flex items-center justify-center">
                <Building2 className="h-6 w-6 text-gray-400" />
              </div>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            {/* Title */}
            <h3 className="font-bold text-lg text-gray-900 mb-1 truncate">
              {job.title}
            </h3>

            {/* Company name */}
            <p className="text-sm text-gray-600 mb-2">{job.company.name}</p>

            {/* Info badges */}
            <div className="flex flex-wrap gap-2 mb-3">
              {job.prefecture && (
                <span className="inline-flex items-center gap-1 text-sm text-gray-600">
                  <MapPin className="h-3.5 w-3.5" />
                  {job.prefecture.name}
                  {job.city && ` ${job.city}`}
                </span>
              )}
              <span className="inline-flex items-center gap-1 text-sm text-gray-600">
                <Banknote className="h-3.5 w-3.5" />
                {formatSalary(job.salaryMin, job.salaryMax)}
              </span>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 mb-3">
              <Badge variant="secondary">
                <Briefcase className="h-3 w-3 mr-1" />
                {employmentTypeLabels[job.employmentType] || job.employmentType}
              </Badge>
              {job.remotePolicy !== "ONSITE" && (
                <Badge variant="info">
                  <Wifi className="h-3 w-3 mr-1" />
                  {remotePolicyLabels[job.remotePolicy] || job.remotePolicy}
                </Badge>
              )}
              {job.industry && (
                <Badge variant="outline">{job.industry.name}</Badge>
              )}
            </div>

            {/* Skills */}
            {skills.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {skills.slice(0, 5).map((skill, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded"
                  >
                    {skill}
                  </span>
                ))}
                {skills.length > 5 && (
                  <span className="px-2 py-0.5 text-gray-400 text-xs">
                    +{skills.length - 5}
                  </span>
                )}
              </div>
            )}

            {/* Fee */}
            {job.fee && (
              <p className="text-xs text-gray-400 mt-2">
                紹介手数料: {job.fee}%
              </p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
