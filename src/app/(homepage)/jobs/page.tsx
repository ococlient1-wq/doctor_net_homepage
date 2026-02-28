"use client";

import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { JobCard } from "@/components/homepage/JobCard";
import { SearchFilter } from "@/components/homepage/SearchFilter";
import { jobs } from "@/data/jobs";
import { Briefcase } from "lucide-react";

function JobsContent() {
  const searchParams = useSearchParams();
  const [keyword, setKeyword] = useState("");
  const [selectedRegion, setSelectedRegion] = useState(
    searchParams.get("region") || "전체"
  );
  const [selectedDepartment, setSelectedDepartment] = useState(
    searchParams.get("department") || "전체"
  );
  const [selectedType, setSelectedType] = useState("전체");

  const filteredJobs = useMemo(() => {
    return jobs
      .filter((j) => j.isPublic)
      .filter((j) => {
        if (keyword) {
          const q = keyword.toLowerCase();
          return (
            j.title.toLowerCase().includes(q) ||
            j.department.includes(q) ||
            j.region.includes(q)
          );
        }
        return true;
      })
      .filter((j) => selectedRegion === "전체" || j.region === selectedRegion)
      .filter(
        (j) =>
          selectedDepartment === "전체" || j.department === selectedDepartment
      )
      .filter(
        (j) =>
          selectedType === "전체" || j.employmentType === selectedType
      )
      .sort((a, b) => a.priority - b.priority);
  }, [keyword, selectedRegion, selectedDepartment, selectedType]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Briefcase className="h-6 w-6 text-blue-600" />
          채용공고
        </h1>
        <p className="text-gray-500 mt-1">
          전국 주요 병원의 채용공고를 확인하세요
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-6">
        <div>
          <SearchFilter
            keyword={keyword}
            setKeyword={setKeyword}
            selectedRegion={selectedRegion}
            setSelectedRegion={setSelectedRegion}
            selectedDepartment={selectedDepartment}
            setSelectedDepartment={setSelectedDepartment}
            selectedType={selectedType}
            setSelectedType={setSelectedType}
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-gray-500">
              총 <span className="font-semibold text-gray-900">{filteredJobs.length}</span>건의 공고
            </p>
          </div>

          {filteredJobs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 text-gray-400">
              <Briefcase className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg font-medium">검색 결과가 없습니다</p>
              <p className="text-sm mt-1">다른 조건으로 검색해 보세요</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function JobsPage() {
  return (
    <Suspense>
      <JobsContent />
    </Suspense>
  );
}
