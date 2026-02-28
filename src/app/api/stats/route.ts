import { NextResponse } from "next/server";
import { jobs } from "@/data/jobs";
import { doctors } from "@/data/doctors";
import { applications } from "@/data/applications";
import { contacts } from "@/data/contacts";

export async function GET() {
  return NextResponse.json({
    totalJobs: jobs.length,
    activeJobs: jobs.filter((j) => j.status === "모집중").length,
    publicJobs: jobs.filter((j) => j.isPublic).length,
    totalDoctors: doctors.length,
    totalApplications: applications.length,
    pendingApplications: applications.filter((a) => a.status === "접수").length,
    totalContacts: contacts.length,
    pendingContacts: contacts.filter((c) => c.status === "접수").length,
  });
}
