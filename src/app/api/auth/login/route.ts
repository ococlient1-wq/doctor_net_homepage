import { NextRequest, NextResponse } from "next/server";
import { mockDoctorUser } from "@/data/doctors";

export async function POST(request: NextRequest) {
  const { email } = await request.json();

  if (email === "minsu.kim@email.com") {
    return NextResponse.json({
      success: true,
      user: mockDoctorUser,
      token: "demo-jwt-token-12345",
    });
  }

  return NextResponse.json(
    { success: false, message: "이메일 또는 비밀번호가 올바르지 않습니다." },
    { status: 401 }
  );
}
