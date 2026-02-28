import { HeroBanner } from "@/components/homepage/HeroBanner";
import { JobCard } from "@/components/homepage/JobCard";
import { Button } from "@/components/ui/button";
import { jobs } from "@/data/jobs";
import Link from "next/link";
import {
  Search,
  Shield,
  Users,
  TrendingUp,
  ArrowRight,
  Stethoscope,
  Heart,
  Brain,
  Bone,
  Baby,
  Eye,
} from "lucide-react";

const departments = [
  { name: "내과", icon: Heart },
  { name: "정형외과", icon: Bone },
  { name: "소아청소년과", icon: Baby },
  { name: "신경외과", icon: Brain },
  { name: "피부과", icon: Stethoscope },
  { name: "응급의학과", icon: Eye },
];

export default function HomePage() {
  const publicJobs = jobs
    .filter((j) => j.isPublic && j.status === "모집중")
    .sort((a, b) => a.priority - b.priority)
    .slice(0, 6);

  return (
    <>
      <HeroBanner />

      {/* 진료과목 빠른 검색 */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-8">
            진료과목별 채용공고
          </h2>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {departments.map((dept) => {
              const Icon = dept.icon;
              return (
                <Link
                  key={dept.name}
                  href={`/jobs?department=${encodeURIComponent(dept.name)}`}
                  className="flex flex-col items-center gap-2 p-4 rounded-xl hover:bg-blue-50 transition-colors group"
                >
                  <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                    <Icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <span className="text-sm font-medium text-gray-700">
                    {dept.name}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 최신 채용공고 */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">최신 채용공고</h2>
            <Button variant="ghost" asChild className="text-blue-600">
              <Link href="/jobs" className="flex items-center gap-1">
                전체보기 <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {publicJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>
      </section>

      {/* 플랫폼 소개 */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold mb-3">
              왜 닥터넷인가요?
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              닥터넷은 의료인 전문 채용 플랫폼으로, 병원과 의사 모두에게 최적의
              매칭을 제공합니다.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center mx-auto mb-4">
                <Search className="h-7 w-7 text-blue-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">맞춤형 매칭</h3>
              <p className="text-sm text-gray-500">
                진료과목, 지역, 근무형태 등 세밀한 조건으로 최적의 채용공고를
                찾아드립니다.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 rounded-2xl bg-emerald-100 flex items-center justify-center mx-auto mb-4">
                <Shield className="h-7 w-7 text-emerald-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">검증된 공고</h3>
              <p className="text-sm text-gray-500">
                전문 담당자가 직접 확인한 신뢰할 수 있는 채용 정보만
                제공합니다.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 rounded-2xl bg-purple-100 flex items-center justify-center mx-auto mb-4">
                <Users className="h-7 w-7 text-purple-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">전문 컨설팅</h3>
              <p className="text-sm text-gray-500">
                채용 전 과정을 전담 컨설턴트가 1:1로 지원하여 성공적인 이직을
                도와드립니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 통계 */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="flex items-center justify-center gap-1 mb-1">
                <TrendingUp className="h-5 w-5" />
              </div>
              <div className="text-3xl md:text-4xl font-bold">1,200+</div>
              <div className="text-blue-200 text-sm mt-1">누적 채용공고</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold">850+</div>
              <div className="text-blue-200 text-sm mt-1">등록 의사</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold">320+</div>
              <div className="text-blue-200 text-sm mt-1">제휴 병원</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold">95%</div>
              <div className="text-blue-200 text-sm mt-1">매칭 만족도</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            지금 닥터넷에서 새로운 기회를 찾아보세요
          </h2>
          <p className="text-gray-500 mb-8 max-w-lg mx-auto">
            무료 회원가입 후 전국 주요 병원의 채용공고를 확인하고 바로 지원할 수
            있습니다.
          </p>
          <div className="flex justify-center gap-3">
            <Button
              size="lg"
              asChild
              className="bg-blue-600 hover:bg-blue-700"
            >
              <Link href="/auth/register">무료 회원가입</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/jobs">채용공고 보기</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
