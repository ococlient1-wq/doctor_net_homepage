"use client";

import { useAuth } from "@/lib/auth";
import { applications } from "@/data/applications";
import { jobs } from "@/data/jobs";
import { hospitals } from "@/data/hospitals";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { User, FileText, Building2, MapPin } from "lucide-react";
import Link from "next/link";

const statusColors: Record<string, string> = {
  접수: "bg-blue-100 text-blue-700",
  검토중: "bg-yellow-100 text-yellow-700",
  면접예정: "bg-purple-100 text-purple-700",
  채용확정: "bg-emerald-100 text-emerald-700",
  불합격: "bg-red-100 text-red-700",
};

export default function MyPage() {
  const { isLoggedIn, user } = useAuth();

  if (!isLoggedIn) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-xl font-bold mb-4">로그인이 필요합니다</h2>
        <Button asChild className="bg-blue-600 hover:bg-blue-700">
          <Link href="/auth/login">로그인하기</Link>
        </Button>
      </div>
    );
  }

  const myApplications = applications.filter(
    (a) => a.doctorId === user?.id
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <User className="h-6 w-6 text-blue-600" />
        마이페이지
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 프로필 카드 */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">내 정보</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
                <User className="h-8 w-8 text-blue-600" />
              </div>
              <div>
                <p className="font-semibold text-lg">{user?.name}</p>
                <p className="text-sm text-gray-500">{user?.specialty}</p>
              </div>
            </div>
            <div className="space-y-2 text-sm pt-3 border-t">
              <p>
                <span className="text-gray-500">이메일:</span> {user?.email}
              </p>
              <p>
                <span className="text-gray-500">전화:</span> {user?.phone}
              </p>
              <p>
                <span className="text-gray-500">면허번호:</span>{" "}
                {user?.licenseNumber}
              </p>
              <p>
                <span className="text-gray-500">경력:</span> {user?.experience}
                년
              </p>
            </div>
            <Button variant="outline" size="sm" className="w-full" asChild>
              <Link href="/mypage/profile">프로필 수정</Link>
            </Button>
          </CardContent>
        </Card>

        {/* 지원 내역 */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <FileText className="h-5 w-5 text-blue-600" />
                지원 내역
              </CardTitle>
            </CardHeader>
            <CardContent>
              {myApplications.length > 0 ? (
                <div className="space-y-4">
                  {myApplications.map((app) => {
                    const job = jobs.find((j) => j.id === app.jobId);
                    const hospital = job
                      ? hospitals.find((h) => h.id === job.hospitalId)
                      : null;
                    return (
                      <div
                        key={app.id}
                        className="flex items-start justify-between p-4 border rounded-lg hover:bg-gray-50"
                      >
                        <div className="space-y-1">
                          <Link
                            href={`/jobs/${app.jobId}`}
                            className="font-medium hover:text-blue-600"
                          >
                            {job?.title}
                          </Link>
                          <div className="flex items-center gap-3 text-sm text-gray-500">
                            <span className="flex items-center gap-1">
                              <Building2 className="h-3 w-3" />
                              {hospital?.name}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {job?.region}
                            </span>
                          </div>
                          <p className="text-xs text-gray-400">
                            지원일: {app.createdAt}
                          </p>
                        </div>
                        <Badge
                          className={statusColors[app.status] || ""}
                        >
                          {app.status}
                        </Badge>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-12 text-gray-400">
                  <FileText className="h-10 w-10 mx-auto mb-3 opacity-50" />
                  <p>지원 내역이 없습니다</p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-3"
                    asChild
                  >
                    <Link href="/jobs">채용공고 보기</Link>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
