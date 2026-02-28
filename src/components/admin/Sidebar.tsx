"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Image,
  FileText,
  HelpCircle,
  Users,
  UserCog,
  BarChart3,
  MessageSquare,
  Stethoscope,
} from "lucide-react";

const sidebarItems = [
  { href: "/admin/banners", label: "배너 관리", icon: Image },
  { href: "/admin/applications", label: "지원/문의 관리", icon: MessageSquare },
  { href: "/admin/doctors", label: "회원 관리", icon: Users },
  { href: "/admin/notices", label: "공지사항 관리", icon: FileText },
  { href: "/admin/faqs", label: "FAQ 관리", icon: HelpCircle },
  { href: "/admin/stats", label: "통계", icon: BarChart3 },
  { href: "/admin/accounts", label: "관리자 계정", icon: UserCog },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-white border-r min-h-screen flex flex-col">
      <div className="p-4 border-b">
        <Link href="/admin/banners" className="flex items-center gap-2">
          <Stethoscope className="h-6 w-6 text-blue-600" />
          <span className="font-bold text-blue-600">닥터넷</span>
          <span className="text-xs bg-blue-100 text-blue-600 px-1.5 py-0.5 rounded">
            Admin
          </span>
        </Link>
      </div>

      <nav className="flex-1 p-3 space-y-1">
        {sidebarItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href || pathname.startsWith(item.href + "/");

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-600 hover:bg-gray-50"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t">
        <Link
          href="/"
          className="flex items-center gap-2 px-3 py-2 text-sm text-gray-500 hover:text-blue-600 transition-colors"
        >
          홈페이지 보기 &rarr;
        </Link>
      </div>
    </aside>
  );
}
