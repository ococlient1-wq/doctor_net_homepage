import { notices } from "@/data/notices";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Calendar } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return notices.filter((n) => n.isPublic).map((n) => ({ id: n.id }));
}

export default async function NoticeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const notice = notices.find((n) => n.id === id);
  if (!notice) notFound();

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <Link
        href="/notice"
        className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-blue-600 mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        공지사항 목록
      </Link>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-2 mb-3">
            {notice.isPinned && (
              <Badge className="bg-blue-100 text-blue-700">공지</Badge>
            )}
            <span className="flex items-center gap-1 text-sm text-gray-400">
              <Calendar className="h-3.5 w-3.5" />
              {notice.createdAt}
            </span>
          </div>
          <h1 className="text-2xl font-bold mb-6">{notice.title}</h1>
          <div className="prose prose-gray max-w-none">
            {notice.content.split("\n").map((line, i) => (
              <p key={i} className="text-gray-600">
                {line || <br />}
              </p>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
