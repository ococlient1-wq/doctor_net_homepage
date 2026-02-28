import { NextRequest, NextResponse } from "next/server";
import { jobs } from "@/data/jobs";
import { hospitals } from "@/data/hospitals";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const publicOnly = searchParams.get("public") !== "false";
  const region = searchParams.get("region");
  const department = searchParams.get("department");
  const type = searchParams.get("type");
  const q = searchParams.get("q");

  let result = publicOnly ? jobs.filter((j) => j.isPublic) : [...jobs];

  if (region && region !== "전체") {
    result = result.filter((j) => j.region === region);
  }
  if (department && department !== "전체") {
    result = result.filter((j) => j.department === department);
  }
  if (type && type !== "전체") {
    result = result.filter((j) => j.employmentType === type);
  }
  if (q) {
    const keyword = q.toLowerCase();
    result = result.filter(
      (j) =>
        j.title.toLowerCase().includes(keyword) ||
        j.department.includes(keyword) ||
        j.region.includes(keyword)
    );
  }

  const enriched = result.map((j) => ({
    ...j,
    hospital: hospitals.find((h) => h.id === j.hospitalId),
  }));

  return NextResponse.json(enriched);
}
