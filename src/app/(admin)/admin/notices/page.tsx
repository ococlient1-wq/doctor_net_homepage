"use client";

import { useState } from "react";
import { notices as initialNotices } from "@/data/notices";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
import { FileText, Plus, Pencil, Trash2, Pin } from "lucide-react";

export default function AdminNoticesPage() {
  const [noticeList, setNoticeList] = useState(initialNotices);

  const togglePublic = (id: string) => {
    setNoticeList((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isPublic: !n.isPublic } : n))
    );
  };

  const togglePinned = (id: string) => {
    setNoticeList((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isPinned: !n.isPinned } : n))
    );
  };

  const deleteNotice = (id: string) => {
    setNoticeList((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <FileText className="h-6 w-6 text-blue-600" />
          공지사항 관리
        </h1>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700 gap-1">
              <Plus className="h-4 w-4" />
              공지 등록
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>새 공지사항 등록</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>제목</Label>
                <Input placeholder="공지사항 제목" />
              </div>
              <div className="space-y-2">
                <Label>내용</Label>
                <Textarea rows={8} placeholder="공지사항 내용을 입력하세요" />
              </div>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <Label>공개</Label>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center gap-2">
                  <Label>상단 고정</Label>
                  <Switch />
                </div>
              </div>
              <Button className="w-full bg-blue-600 hover:bg-blue-700">
                등록하기
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">
            공지사항 목록 ({noticeList.length}건)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>제목</TableHead>
                <TableHead className="text-center">고정</TableHead>
                <TableHead className="text-center">공개</TableHead>
                <TableHead>등록일</TableHead>
                <TableHead className="text-right">관리</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {noticeList.map((notice) => (
                <TableRow key={notice.id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-2">
                      {notice.isPinned && (
                        <Pin className="h-3.5 w-3.5 text-blue-600" />
                      )}
                      {notice.title}
                    </div>
                  </TableCell>
                  <TableCell className="text-center">
                    <Switch
                      checked={notice.isPinned}
                      onCheckedChange={() => togglePinned(notice.id)}
                    />
                  </TableCell>
                  <TableCell className="text-center">
                    <Switch
                      checked={notice.isPublic}
                      onCheckedChange={() => togglePublic(notice.id)}
                    />
                  </TableCell>
                  <TableCell className="text-sm text-gray-500">
                    {notice.createdAt}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Pencil className="h-3.5 w-3.5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-red-500"
                        onClick={() => deleteNotice(notice.id)}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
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
