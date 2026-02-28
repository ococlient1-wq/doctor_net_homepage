"use client";

import { useState } from "react";
import { doctors as initialDoctors } from "@/data/doctors";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Users, Search } from "lucide-react";
import { Doctor } from "@/types";

const statusColors: Record<string, string> = {
  활성: "bg-emerald-100 text-emerald-700",
  비활성: "bg-gray-200 text-gray-500",
  차단: "bg-red-100 text-red-700",
};

export default function AdminDoctorsPage() {
  const [doctorList, setDoctorList] = useState(initialDoctors);
  const [search, setSearch] = useState("");

  const filtered = doctorList.filter(
    (d) =>
      d.name.includes(search) ||
      d.email.includes(search) ||
      d.specialty.includes(search)
  );

  const updateStatus = (id: string, status: Doctor["status"]) => {
    setDoctorList((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status } : d))
    );
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold flex items-center gap-2">
        <Users className="h-6 w-6 text-blue-600" />
        회원(의사) 관리
      </h1>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">
              회원 목록 ({filtered.length}명)
            </CardTitle>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="이름, 이메일, 전공 검색"
                className="pl-10"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>이름</TableHead>
                <TableHead>이메일</TableHead>
                <TableHead>전화번호</TableHead>
                <TableHead>면허번호</TableHead>
                <TableHead>전공</TableHead>
                <TableHead className="text-center">경력</TableHead>
                <TableHead>상태</TableHead>
                <TableHead>가입일</TableHead>
                <TableHead className="text-right">상태 변경</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((doctor) => (
                <TableRow key={doctor.id}>
                  <TableCell className="font-medium">{doctor.name}</TableCell>
                  <TableCell className="text-sm text-gray-500">
                    {doctor.email}
                  </TableCell>
                  <TableCell className="text-sm">{doctor.phone}</TableCell>
                  <TableCell className="text-sm font-mono">
                    {doctor.licenseNumber}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{doctor.specialty}</Badge>
                  </TableCell>
                  <TableCell className="text-center text-sm">
                    {doctor.experience}년
                  </TableCell>
                  <TableCell>
                    <Badge className={statusColors[doctor.status] || ""}>
                      {doctor.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-gray-500">
                    {doctor.createdAt}
                  </TableCell>
                  <TableCell className="text-right">
                    <Select
                      value={doctor.status}
                      onValueChange={(v) =>
                        updateStatus(doctor.id, v as Doctor["status"])
                      }
                    >
                      <SelectTrigger className="w-[100px] h-8 text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="활성">활성</SelectItem>
                        <SelectItem value="비활성">비활성</SelectItem>
                        <SelectItem value="차단">차단</SelectItem>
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
