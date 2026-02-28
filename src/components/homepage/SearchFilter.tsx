"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, X, ChevronsUpDown, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface SearchFilterProps {
  keyword: string;
  setKeyword: (v: string) => void;
  selectedRegion: string;
  setSelectedRegion: (v: string) => void;
  selectedDepartment: string;
  setSelectedDepartment: (v: string) => void;
  selectedType: string;
  setSelectedType: (v: string) => void;
}

const regions = [
  "서울",
  "경기",
  "인천",
  "부산",
  "대구",
  "광주",
  "대전",
  "울산",
  "세종",
  "강원",
  "충북",
  "충남",
  "전북",
  "전남",
  "경북",
  "경남",
  "제주",
];

const departments = [
  "내과",
  "외과",
  "정형외과",
  "신경외과",
  "흉부외과",
  "성형외과",
  "소아청소년과",
  "산부인과",
  "응급의학과",
  "마취통증의학과",
  "피부과",
  "비뇨의학과",
  "안과",
  "이비인후과",
  "정신건강의학과",
  "재활의학과",
  "영상의학과",
  "방사선종양학과",
  "가정의학과",
  "신경과",
  "진단검사의학과",
  "병리과",
  "직업환경의학과",
  "핵의학과",
  "예방의학과",
  "결핵과",
  "치과",
  "한방내과",
  "한방외과",
  "침구과",
];

const types = ["전체", "상근", "비상근", "당직", "파트"];

function FilterCombobox({
  label,
  placeholder,
  searchPlaceholder,
  options,
  value,
  onChange,
}: {
  label: string;
  placeholder: string;
  searchPlaceholder: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const selected = value === "전체" ? "" : value;

  return (
    <div>
      <p className="text-sm font-medium text-gray-700 mb-1.5">{label}</p>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className="w-full justify-between font-normal h-9 text-sm"
          >
            <span className={cn("truncate", !selected && "text-muted-foreground")}>
              {selected || placeholder}
            </span>
            <ChevronsUpDown className="h-3.5 w-3.5 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0" align="start">
          <Command>
            <CommandInput placeholder={searchPlaceholder} className="h-9" />
            <CommandList>
              <CommandEmpty>결과 없음</CommandEmpty>
              <CommandGroup>
                <CommandItem
                  value="전체"
                  onSelect={() => {
                    onChange("전체");
                    setOpen(false);
                  }}
                >
                  전체
                  <Check
                    className={cn(
                      "ml-auto h-4 w-4",
                      !selected ? "opacity-100" : "opacity-0"
                    )}
                  />
                </CommandItem>
                {options.map((opt) => (
                  <CommandItem
                    key={opt}
                    value={opt}
                    onSelect={() => {
                      onChange(opt === value ? "전체" : opt);
                      setOpen(false);
                    }}
                  >
                    {opt}
                    <Check
                      className={cn(
                        "ml-auto h-4 w-4",
                        value === opt ? "opacity-100" : "opacity-0"
                      )}
                    />
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
}

export function SearchFilter(props: SearchFilterProps) {
  const {
    keyword,
    setKeyword,
    selectedRegion,
    setSelectedRegion,
    selectedDepartment,
    setSelectedDepartment,
    selectedType,
    setSelectedType,
  } = props;

  const hasFilter =
    keyword ||
    selectedRegion !== "전체" ||
    selectedDepartment !== "전체" ||
    selectedType !== "전체";

  const clearAll = () => {
    setKeyword("");
    setSelectedRegion("전체");
    setSelectedDepartment("전체");
    setSelectedType("전체");
  };

  const activeFilters: { label: string; onClear: () => void }[] = [];
  if (selectedRegion !== "전체")
    activeFilters.push({ label: selectedRegion, onClear: () => setSelectedRegion("전체") });
  if (selectedDepartment !== "전체")
    activeFilters.push({ label: selectedDepartment, onClear: () => setSelectedDepartment("전체") });
  if (selectedType !== "전체")
    activeFilters.push({ label: selectedType, onClear: () => setSelectedType("전체") });

  return (
    <div className="bg-white rounded-xl border p-4 space-y-4 lg:sticky lg:top-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input
          placeholder="병원명, 키워드 검색"
          className="pl-10"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
      </div>

      <FilterCombobox
        label="지역"
        placeholder="전체 지역"
        searchPlaceholder="지역 검색..."
        options={regions}
        value={selectedRegion}
        onChange={setSelectedRegion}
      />

      <FilterCombobox
        label="진료과목"
        placeholder="전체 과목"
        searchPlaceholder="진료과목 검색..."
        options={departments}
        value={selectedDepartment}
        onChange={setSelectedDepartment}
      />

      <div>
        <p className="text-sm font-medium text-gray-700 mb-1.5">근무형태</p>
        <Select value={selectedType} onValueChange={setSelectedType}>
          <SelectTrigger className="w-full h-9 text-sm">
            <SelectValue placeholder="전체" />
          </SelectTrigger>
          <SelectContent>
            {types.map((t) => (
              <SelectItem key={t} value={t}>
                {t}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {activeFilters.length > 0 && (
        <div>
          <p className="text-xs text-gray-500 mb-1.5">적용된 필터</p>
          <div className="flex flex-wrap gap-1.5">
            {activeFilters.map((f) => (
              <Badge
                key={f.label}
                variant="secondary"
                className="gap-1 cursor-pointer hover:bg-gray-200 pr-1"
                onClick={f.onClear}
              >
                {f.label}
                <X className="h-3 w-3" />
              </Badge>
            ))}
          </div>
        </div>
      )}

      {hasFilter && (
        <Button
          variant="ghost"
          size="sm"
          onClick={clearAll}
          className="text-gray-500 w-full"
        >
          <X className="h-3 w-3 mr-1" />
          필터 초기화
        </Button>
      )}
    </div>
  );
}
