import { NextResponse } from "next/server";
import { faqs } from "@/data/faqs";

export async function GET() {
  const publicFaqs = faqs.filter((f) => f.isPublic).sort((a, b) => a.order - b.order);
  return NextResponse.json(publicFaqs);
}
