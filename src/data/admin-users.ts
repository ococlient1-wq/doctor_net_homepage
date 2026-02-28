import { AdminUser } from "@/types";

export const adminUsers: AdminUser[] = [
  {
    id: "admin1",
    name: "관리자",
    email: "admin@doctornet.co.kr",
    role: "슈퍼관리자",
    status: "활성",
    createdAt: "2025-12-01",
  },
  {
    id: "admin2",
    name: "이영호",
    email: "yhlee@doctornet.co.kr",
    role: "일반관리자",
    status: "활성",
    createdAt: "2026-01-10",
  },
  {
    id: "admin3",
    name: "김서연",
    email: "sykim@doctornet.co.kr",
    role: "일반관리자",
    status: "비활성",
    createdAt: "2026-01-15",
  },
];

export const mockAdminUser = {
  id: "admin1",
  name: "관리자",
  email: "admin@doctornet.co.kr",
  role: "슈퍼관리자" as const,
  status: "활성" as const,
  createdAt: "2025-12-01",
};
