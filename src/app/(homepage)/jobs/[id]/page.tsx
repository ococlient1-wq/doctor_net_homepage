import { jobs } from "@/data/jobs";
import { hospitals } from "@/data/hospitals";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { JobCard } from "@/components/homepage/JobCard";
import {
  MapPin,
  Building2,
  Banknote,
  Clock,
  Briefcase,
  Eye,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return jobs.filter((j) => j.isPublic).map((j) => ({ id: j.id }));
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const job = jobs.find((j) => j.id === id);
  if (!job) notFound();

  const hospital = hospitals.find((h) => h.id === job.hospitalId);

  const relatedJobs = jobs
    .filter(
      (j) =>
        j.id !== job.id &&
        j.isPublic &&
        j.status === "모집중" &&
        (j.department === job.department || j.region === job.region)
    )
    .slice(0, 3);

  return (
    <div className="container mx-auto px-4 py-8">
      <Link
        href="/jobs"
        className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-blue-600 mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        채용공고 목록
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* 공고 헤더 */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-3">
                <Badge className="bg-blue-100 text-blue-700">
                  {job.employmentType}
                </Badge>
                <Badge
                  className={
                    job.status === "모집중"
                      ? "bg-emerald-500 text-white"
                      : "bg-gray-200 text-gray-500"
                  }
                >
                  {job.status}
                </Badge>
                <Badge variant="outline">{job.department}</Badge>
              </div>

              <h1 className="text-2xl font-bold mb-4">{job.title}</h1>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <Building2 className="h-4 w-4 text-gray-400" />
                  <span>{hospital?.name}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  <span>{job.region}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Banknote className="h-4 w-4 text-gray-400" />
                  <span>{job.salary}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Eye className="h-4 w-4 text-gray-400" />
                  <span>조회 {job.viewCount}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 상세 내용 */}
          <Card>
            <CardContent className="p-6 space-y-6">
              <div>
                <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
                  <Briefcase className="h-5 w-5 text-blue-600" />
                  채용 상세
                </h2>
                <p className="text-gray-600 whitespace-pre-line">
                  {job.description}
                </p>
              </div>

              <Separator />

              <div>
                <h2 className="text-lg font-semibold mb-3">자격 요건</h2>
                <ul className="space-y-2">
                  {job.requirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-2 text-gray-600">
                      <CheckCircle2 className="h-4 w-4 text-blue-500 mt-0.5 shrink-0" />
                      {req}
                    </li>
                  ))}
                </ul>
              </div>

              <Separator />

              <div>
                <h2 className="text-lg font-semibold mb-3">복리후생</h2>
                <div className="flex flex-wrap gap-2">
                  {job.benefits.map((benefit, i) => (
                    <Badge key={i} variant="secondary">
                      {benefit}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 사이드바 */}
        <div className="space-y-6">
          <Card className="sticky top-24">
            <CardContent className="p-6 space-y-4">
              <h3 className="font-semibold">지원하기</h3>
              <p className="text-sm text-gray-500">
                이 공고에 관심이 있으시면 지금 바로 지원하세요.
              </p>
              <Button
                className="w-full bg-blue-600 hover:bg-blue-700"
                size="lg"
                asChild
              >
                <Link href={`/apply/${job.id}`}>지원하기</Link>
              </Button>
              <Button variant="outline" className="w-full" size="lg" asChild>
                <Link href="/contact">상담 문의</Link>
              </Button>

              <Separator />

              {hospital && (
                <div>
                  <h3 className="font-semibold mb-2">병원 정보</h3>
                  <div className="space-y-2 text-sm text-gray-600">
                    <p className="font-medium text-gray-900">
                      {hospital.name}
                    </p>
                    <p>{hospital.address}</p>
                    <p>{hospital.scale}</p>
                    <p className="text-gray-500">{hospital.description}</p>
                  </div>
                </div>
              )}

              <Separator />

              <div className="text-xs text-gray-400 space-y-1">
                <p>등록일: {job.createdAt}</p>
                <p>수정일: {job.updatedAt}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* 관련 공고 */}
      {relatedJobs.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-bold mb-4">관련 채용공고</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {relatedJobs.map((rj) => (
              <JobCard key={rj.id} job={rj} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
