import { NextResponse } from "next/server";
import { notices } from "@/data/notices";

export async function GET() {
  const publicNotices = notices
    .filter((n) => n.isPublic)
    .sort((a, b) => {
      if (a.isPinned !== b.isPinned) return a.isPinned ? -1 : 1;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  return NextResponse.json(publicNotices);
}
