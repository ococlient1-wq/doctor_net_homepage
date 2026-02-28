"use client";

import { useState } from "react";
import { adminUsers as initialAdmins } from "@/data/admin-users";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { UserCog, Plus, Pencil } from "lucide-react";
import { AdminUser } from "@/types";

const roleColors: Record<string, string> = {
  슈퍼관리자: "bg-purple-100 text-purple-700",
  일반관리자: "bg-blue-100 text-blue-700",
};

const statusColors: Record<string, string> = {
  활성: "bg-emerald-100 text-emerald-700",
  비활성: "bg-gray-200 text-gray-500",
};

export default function AdminAccountsPage() {
  const [adminList, setAdminList] = useState(initialAdmins);

  const updateStatus = (id: string, status: AdminUser["status"]) => {
    setAdminList((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status } : a))
    );
  };

  const updateRole = (id: string, role: AdminUser["role"]) => {
    setAdminList((prev) =>
      prev.map((a) => (a.id === id ? { ...a, role } : a))
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <UserCog className="h-6 w-6 text-blue-600" />
          관리자 계정 관리
        </h1>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700 gap-1">
              <Plus className="h-4 w-4" />
              관리자 추가
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>새 관리자 추가</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>이름</Label>
                <Input placeholder="이름" />
              </div>
              <div className="space-y-2">
                <Label>이메일</Label>
                <Input type="email" placeholder="email@doctornet.co.kr" />
              </div>
              <div className="space-y-2">
                <Label>비밀번호</Label>
                <Input type="password" placeholder="초기 비밀번호" />
              </div>
              <div className="space-y-2">
                <Label>권한</Label>
                <Select defaultValue="일반관리자">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="슈퍼관리자">슈퍼관리자</SelectItem>
                    <SelectItem value="일반관리자">일반관리자</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button className="w-full bg-blue-600 hover:bg-blue-700">
                추가하기
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">
            관리자 목록 ({adminList.length}명)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>이름</TableHead>
                <TableHead>이메일</TableHead>
                <TableHead>권한</TableHead>
                <TableHead>상태</TableHead>
                <TableHead>등록일</TableHead>
                <TableHead className="text-right">관리</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {adminList.map((admin) => (
                <TableRow key={admin.id}>
                  <TableCell className="font-medium">{admin.name}</TableCell>
                  <TableCell className="text-sm text-gray-500">
                    {admin.email}
                  </TableCell>
                  <TableCell>
                    <Select
                      value={admin.role}
                      onValueChange={(v) =>
                        updateRole(admin.id, v as AdminUser["role"])
                      }
                    >
                      <SelectTrigger className="w-[120px] h-8 text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="슈퍼관리자">슈퍼관리자</SelectItem>
                        <SelectItem value="일반관리자">일반관리자</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell>
                    <Badge className={statusColors[admin.status] || ""}>
                      {admin.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-gray-500">
                    {admin.createdAt}
                  </TableCell>
                  <TableCell className="text-right">
                    <Select
                      value={admin.status}
                      onValueChange={(v) =>
                        updateStatus(admin.id, v as AdminUser["status"])
                      }
                    >
                      <SelectTrigger className="w-[90px] h-8 text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="활성">활성</SelectItem>
                        <SelectItem value="비활성">비활성</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
