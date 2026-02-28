import {
  Card,
  CardContent,
} from "@/components/ui/card";
import {
  Stethoscope,
  Target,
  Users,
  TrendingUp,
  Award,
  CheckCircle2,
} from "lucide-react";

const milestones = [
  { year: "2020", event: "닥터넷 서비스 기획 및 개발 시작" },
  { year: "2021", event: "베타 서비스 출시, 초기 병원 50곳 제휴" },
  { year: "2022", event: "정식 서비스 출시, 의사 회원 200명 돌파" },
  { year: "2023", event: "제휴 병원 150곳, 매칭 성공 500건 달성" },
  { year: "2024", event: "AI 매칭 시스템 도입, 모바일 앱 출시" },
  { year: "2025", event: "누적 매칭 1,000건 돌파, 지방 병원 특별 채용 프로그램 시작" },
  { year: "2026", event: "홈페이지 리뉴얼, 전국 320개 병원 제휴" },
];

export default function AboutPage() {
  return (
    <div>
      {/* 히어로 */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <Stethoscope className="h-12 w-12 mx-auto mb-4" />
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            닥터넷을 소개합니다
          </h1>
          <p className="text-blue-100 max-w-xl mx-auto text-lg">
            병원과 의사를 연결하는 전문 채용 플랫폼으로,
            <br />
            더 나은 의료 환경을 만들어갑니다.
          </p>
        </div>
      </section>

      {/* 비전 */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="text-center">
              <CardContent className="p-6">
                <Target className="h-10 w-10 text-blue-600 mx-auto mb-3" />
                <h3 className="font-semibold text-lg mb-2">미션</h3>
                <p className="text-sm text-gray-500">
                  의료인의 커리어와 병원의 인재 확보를 동시에 해결하는 최적의
                  매칭 플랫폼
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <TrendingUp className="h-10 w-10 text-emerald-600 mx-auto mb-3" />
                <h3 className="font-semibold text-lg mb-2">비전</h3>
                <p className="text-sm text-gray-500">
                  대한민국 No.1 의료인 채용 플랫폼으로 의료 인력 수급 불균형
                  문제를 해소
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <Award className="h-10 w-10 text-purple-600 mx-auto mb-3" />
                <h3 className="font-semibold text-lg mb-2">핵심가치</h3>
                <p className="text-sm text-gray-500">
                  신뢰, 전문성, 혁신을 바탕으로 의료 채용 시장의 투명성을 높여갑니다
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 강점 */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-10">
            닥터넷의 강점
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {[
              "전문 컨설턴트의 1:1 맞춤 매칭",
              "전국 320개 이상의 제휴 병원",
              "95%의 높은 매칭 만족도",
              "의사 면허 검증을 통한 신뢰성 확보",
              "실시간 채용공고 업데이트",
              "채용 전 과정 무료 지원",
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 p-4 bg-white rounded-lg">
                <CheckCircle2 className="h-5 w-5 text-blue-600 shrink-0" />
                <span className="font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 연혁 */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-2xl">
          <h2 className="text-2xl font-bold text-center mb-10">연혁</h2>
          <div className="space-y-6">
            {milestones.map((m, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-16 text-right">
                  <span className="font-bold text-blue-600">{m.year}</span>
                </div>
                <div className="w-3 flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-blue-600 shrink-0" />
                  {i < milestones.length - 1 && (
                    <div className="w-0.5 flex-1 bg-blue-200" />
                  )}
                </div>
                <p className="text-gray-600 pb-6">{m.event}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 팀 소개 */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-4">함께하는 팀</h2>
          <p className="text-gray-500 mb-10 max-w-lg mx-auto">
            의료 현장과 채용 시장에 대한 깊은 이해를 바탕으로 최적의 서비스를
            제공합니다.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {[
              { role: "CEO", name: "김대표", desc: "의료경영학 박사" },
              { role: "CTO", name: "이기술", desc: "IT 플랫폼 15년" },
              { role: "의료총괄", name: "박의사", desc: "전문의 출신" },
              { role: "매칭팀장", name: "최매칭", desc: "HR 컨설팅 10년" },
            ].map((member, i) => (
              <div key={i}>
                <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-3">
                  <Users className="h-8 w-8 text-blue-600" />
                </div>
                <p className="font-semibold">{member.name}</p>
                <p className="text-sm text-blue-600">{member.role}</p>
                <p className="text-xs text-gray-400">{member.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
