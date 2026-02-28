"use client";

import { use, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";
import { jobs } from "@/data/jobs";
import { hospitals } from "@/data/hospitals";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, CheckCircle2, Building2, MapPin } from "lucide-react";
import Link from "next/link";

export default function ApplyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const { isLoggedIn, user } = useAuth();
  const [submitted, setSubmitted] = useState(false);

  const job = jobs.find((j) => j.id === id);
  const hospital = job ? hospitals.find((h) => h.id === job.hospitalId) : null;

  if (!isLoggedIn) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-xl font-bold mb-4">로그인이 필요합니다</h2>
        <p className="text-gray-500 mb-6">지원하시려면 먼저 로그인해 주세요.</p>
        <Button asChild className="bg-blue-600 hover:bg-blue-700">
          <Link href="/auth/login">로그인하기</Link>
        </Button>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p>공고를 찾을 수 없습니다.</p>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <CheckCircle2 className="h-16 w-16 text-emerald-500 mx-auto mb-4" />
        <h2 className="text-xl font-bold mb-2">지원이 완료되었습니다!</h2>
        <p className="text-gray-500 mb-6">
          마이페이지에서 지원 상태를 확인하실 수 있습니다.
        </p>
        <div className="flex justify-center gap-3">
          <Button asChild className="bg-blue-600 hover:bg-blue-700">
            <Link href="/mypage">마이페이지</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/jobs">다른 공고 보기</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <Link
        href={`/jobs/${id}`}
        className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-blue-600 mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        공고 상세로 돌아가기
      </Link>

      <Card className="mb-6">
        <CardContent className="p-5">
          <Badge className="bg-blue-100 text-blue-700 mb-2">
            {job.employmentType}
          </Badge>
          <h2 className="text-lg font-semibold">{job.title}</h2>
          <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <Building2 className="h-3.5 w-3.5" />
              {hospital?.name}
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              {job.region}
            </span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>지원서 작성</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="space-y-4"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>이름</Label>
                <Input value={user?.name || ""} readOnly className="bg-gray-50" />
              </div>
              <div className="space-y-2">
                <Label>이메일</Label>
                <Input value={user?.email || ""} readOnly className="bg-gray-50" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">자기소개 / 지원동기</Label>
              <Textarea
                id="message"
                placeholder="간단한 자기소개와 지원동기를 입력해 주세요."
                rows={6}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="resume">이력서 첨부</Label>
              <Input id="resume" type="file" accept=".pdf,.doc,.docx" />
              <p className="text-xs text-gray-400">PDF, DOC, DOCX (최대 10MB)</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="wish">희망 사항 (선택)</Label>
              <Textarea
                id="wish"
                placeholder="급여, 근무 시간 등 희망사항이 있으면 입력해 주세요."
                rows={3}
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700"
              size="lg"
            >
              지원하기
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
