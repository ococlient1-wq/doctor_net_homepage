import { NextRequest, NextResponse } from "next/server";
import { applications } from "@/data/applications";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const doctorId = searchParams.get("doctorId");

  let result = [...applications];
  if (doctorId) {
    result = result.filter((a) => a.doctorId === doctorId);
  }

  return NextResponse.json(result);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { doctorId, jobId, message } = body;

  if (!doctorId || !jobId) {
    return NextResponse.json(
      { success: false, message: "필수 항목이 누락되었습니다." },
      { status: 400 }
    );
  }

  return NextResponse.json({
    success: true,
    message: "지원이 접수되었습니다.",
    application: {
      id: `a${Date.now()}`,
      doctorId,
      jobId,
      message,
      status: "접수",
      createdAt: new Date().toISOString().split("T")[0],
    },
  });
}
