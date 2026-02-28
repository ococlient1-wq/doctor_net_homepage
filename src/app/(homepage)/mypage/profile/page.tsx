"use client";

import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function ProfilePage() {
  const { isLoggedIn, user } = useAuth();
  const [saved, setSaved] = useState(false);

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

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <Link
        href="/mypage"
        className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-blue-600 mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        마이페이지
      </Link>

      <Card>
        <CardHeader>
          <CardTitle>프로필 수정</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSaved(true);
              setTimeout(() => setSaved(false), 2000);
            }}
            className="space-y-4"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>이름</Label>
                <Input defaultValue={user?.name} />
              </div>
              <div className="space-y-2">
                <Label>전화번호</Label>
                <Input defaultValue={user?.phone} />
              </div>
            </div>
            <div className="space-y-2">
              <Label>이메일</Label>
              <Input defaultValue={user?.email} readOnly className="bg-gray-50" />
            </div>
            <div className="space-y-2">
              <Label>면허번호</Label>
              <Input defaultValue={user?.licenseNumber} readOnly className="bg-gray-50" />
            </div>
            <div className="space-y-2">
              <Label>전공과목</Label>
              <Input defaultValue={user?.specialty} />
            </div>
            <div className="space-y-2">
              <Label>경력 (년)</Label>
              <Input type="number" defaultValue={user?.experience} />
            </div>
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
              {saved ? "저장되었습니다!" : "저장하기"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
