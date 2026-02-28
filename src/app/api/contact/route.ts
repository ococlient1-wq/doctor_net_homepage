import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { name, phone, email, message } = body;

  if (!name || !phone || !email || !message) {
    return NextResponse.json(
      { success: false, message: "필수 항목을 모두 입력해 주세요." },
      { status: 400 }
    );
  }

  return NextResponse.json({
    success: true,
    message: "문의가 접수되었습니다.",
    id: `c${Date.now()}`,
  });
}
