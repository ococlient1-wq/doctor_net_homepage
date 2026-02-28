import { notices } from "@/data/notices";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bell, Pin } from "lucide-react";
import Link from "next/link";

export default function NoticePage() {
  const publicNotices = notices
    .filter((n) => n.isPublic)
    .sort((a, b) => {
      if (a.isPinned !== b.isPinned) return a.isPinned ? -1 : 1;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <Bell className="h-6 w-6 text-blue-600" />
        공지사항
      </h1>

      <div className="space-y-3">
        {publicNotices.map((notice) => (
          <Link key={notice.id} href={`/notice/${notice.id}`}>
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {notice.isPinned && (
                    <Pin className="h-4 w-4 text-blue-600 shrink-0" />
                  )}
                  <div>
                    <div className="flex items-center gap-2">
                      {notice.isPinned && (
                        <Badge className="bg-blue-100 text-blue-700 text-xs">
                          공지
                        </Badge>
                      )}
                      <span className="font-medium">{notice.title}</span>
                    </div>
                  </div>
                </div>
                <span className="text-sm text-gray-400 shrink-0 ml-4">
                  {notice.createdAt}
                </span>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
