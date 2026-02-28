import { NextRequest, NextResponse } from "next/server";
import { jobs } from "@/data/jobs";
import { hospitals } from "@/data/hospitals";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const job = jobs.find((j) => j.id === id);
  if (!job) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const hospital = hospitals.find((h) => h.id === job.hospitalId);
  const related = jobs
    .filter(
      (j) =>
        j.id !== job.id &&
        j.isPublic &&
        (j.department === job.department || j.region === job.region)
    )
    .slice(0, 3);

  return NextResponse.json({ ...job, hospital, relatedJobs: related });
}
