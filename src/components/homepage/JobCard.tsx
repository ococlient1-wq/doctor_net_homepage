import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock, Building2, Banknote } from "lucide-react";
import { Job } from "@/types";
import { hospitals } from "@/data/hospitals";

interface JobCardProps {
  job: Job;
}

const typeColors: Record<string, string> = {
  상근: "bg-blue-100 text-blue-700",
  비상근: "bg-green-100 text-green-700",
  당직: "bg-orange-100 text-orange-700",
  파트: "bg-purple-100 text-purple-700",
};

export function JobCard({ job }: JobCardProps) {
  const hospital = hospitals.find((h) => h.id === job.hospitalId);

  return (
    <Link href={`/jobs/${job.id}`}>
      <Card className="hover:shadow-lg transition-shadow duration-200 h-full">
        <CardContent className="p-5">
          <div className="flex items-start justify-between mb-3">
            <Badge
              variant="secondary"
              className={typeColors[job.employmentType] || ""}
            >
              {job.employmentType}
            </Badge>
            {job.status === "모집중" && (
              <Badge className="bg-emerald-500 text-white">모집중</Badge>
            )}
            {job.status === "마감" && (
              <Badge variant="secondary" className="bg-gray-200 text-gray-500">
                마감
              </Badge>
            )}
          </div>

          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-1">
            {job.title}
          </h3>

          <div className="space-y-1.5 text-sm text-gray-500">
            <div className="flex items-center gap-1.5">
              <Building2 className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{hospital?.name}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span>{job.region}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Banknote className="h-3.5 w-3.5 shrink-0" />
              <span>{job.salary}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 shrink-0" />
              <span>{job.createdAt}</span>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t">
            <Badge variant="outline" className="text-xs">
              {job.department}
            </Badge>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
