"use client";

import { useState } from "react";
import { applications as initialApps } from "@/data/applications";
import { contacts as initialContacts } from "@/data/contacts";
import { doctors } from "@/data/doctors";
import { jobs } from "@/data/jobs";
import { hospitals } from "@/data/hospitals";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
import { MessageSquare, FileText } from "lucide-react";
import { Application, Contact } from "@/types";

const appStatusColors: Record<string, string> = {
  접수: "bg-blue-100 text-blue-700",
  검토중: "bg-yellow-100 text-yellow-700",
  면접예정: "bg-purple-100 text-purple-700",
  채용확정: "bg-emerald-100 text-emerald-700",
  불합격: "bg-red-100 text-red-700",
};

const contactStatusColors: Record<string, string> = {
  접수: "bg-blue-100 text-blue-700",
  처리중: "bg-yellow-100 text-yellow-700",
  완료: "bg-emerald-100 text-emerald-700",
};

export default function AdminApplicationsPage() {
  const [appList, setAppList] = useState(initialApps);
  const [contactList, setContactList] = useState(initialContacts);

  const updateAppStatus = (id: string, status: Application["status"]) => {
    setAppList((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status } : a))
    );
  };

  const updateContactStatus = (id: string, status: Contact["status"]) => {
    setContactList((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status } : c))
    );
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold flex items-center gap-2">
        <MessageSquare className="h-6 w-6 text-blue-600" />
        지원 / 문의 관리
      </h1>

      <Tabs defaultValue="applications">
        <TabsList>
          <TabsTrigger value="applications" className="gap-1">
            <FileText className="h-4 w-4" />
            지원 내역 ({appList.length})
          </TabsTrigger>
          <TabsTrigger value="contacts" className="gap-1">
            <MessageSquare className="h-4 w-4" />
            문의 내역 ({contactList.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="applications">
          <Card>
            <CardContent className="pt-6">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>지원자</TableHead>
                    <TableHead>전공</TableHead>
                    <TableHead>지원 공고</TableHead>
                    <TableHead>병원</TableHead>
                    <TableHead>지원일</TableHead>
                    <TableHead>상태</TableHead>
                    <TableHead className="text-right">상태 변경</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {appList.map((app) => {
                    const doctor = doctors.find((d) => d.id === app.doctorId);
                    const job = jobs.find((j) => j.id === app.jobId);
                    const hospital = job
                      ? hospitals.find((h) => h.id === job.hospitalId)
                      : null;
                    return (
                      <TableRow key={app.id}>
                        <TableCell className="font-medium">
                          {doctor?.name}
                        </TableCell>
                        <TableCell className="text-sm text-gray-500">
                          {doctor?.specialty}
                        </TableCell>
                        <TableCell className="text-sm max-w-[180px] truncate">
                          {job?.title}
                        </TableCell>
                        <TableCell className="text-sm text-gray-500">
                          {hospital?.name}
                        </TableCell>
                        <TableCell className="text-sm text-gray-500">
                          {app.createdAt}
                        </TableCell>
                        <TableCell>
                          <Badge
                            className={appStatusColors[app.status] || ""}
                          >
                            {app.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Select
                            value={app.status}
                            onValueChange={(v) =>
                              updateAppStatus(
                                app.id,
                                v as Application["status"]
                              )
                            }
                          >
                            <SelectTrigger className="w-[120px] h-8 text-xs">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="접수">접수</SelectItem>
                              <SelectItem value="검토중">검토중</SelectItem>
                              <SelectItem value="면접예정">면접예정</SelectItem>
                              <SelectItem value="채용확정">채용확정</SelectItem>
                              <SelectItem value="불합격">불합격</SelectItem>
                            </SelectContent>
                          </Select>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contacts">
          <Card>
            <CardContent className="pt-6">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>이름</TableHead>
                    <TableHead>연락처</TableHead>
                    <TableHead>이메일</TableHead>
                    <TableHead>문의 내용</TableHead>
                    <TableHead>날짜</TableHead>
                    <TableHead>상태</TableHead>
                    <TableHead className="text-right">상태 변경</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {contactList.map((c) => (
                    <TableRow key={c.id}>
                      <TableCell className="font-medium">{c.name}</TableCell>
                      <TableCell className="text-sm">{c.phone}</TableCell>
                      <TableCell className="text-sm text-gray-500">
                        {c.email}
                      </TableCell>
                      <TableCell className="text-sm max-w-[200px] truncate">
                        {c.message}
                      </TableCell>
                      <TableCell className="text-sm text-gray-500">
                        {c.createdAt}
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={contactStatusColors[c.status] || ""}
                        >
                          {c.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Select
                          value={c.status}
                          onValueChange={(v) =>
                            updateContactStatus(
                              c.id,
                              v as Contact["status"]
                            )
                          }
                        >
                          <SelectTrigger className="w-[100px] h-8 text-xs">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="접수">접수</SelectItem>
                            <SelectItem value="처리중">처리중</SelectItem>
                            <SelectItem value="완료">완료</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
