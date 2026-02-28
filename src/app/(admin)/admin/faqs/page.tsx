"use client";

import { useState } from "react";
import { faqs as initialFaqs } from "@/data/faqs";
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
import { HelpCircle, Plus, Pencil, Trash2 } from "lucide-react";

export default function AdminFaqsPage() {
  const [faqList, setFaqList] = useState(initialFaqs);

  const togglePublic = (id: string) => {
    setFaqList((prev) =>
      prev.map((f) => (f.id === id ? { ...f, isPublic: !f.isPublic } : f))
    );
  };

  const deleteFaq = (id: string) => {
    setFaqList((prev) => prev.filter((f) => f.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <HelpCircle className="h-6 w-6 text-blue-600" />
          FAQ 관리
        </h1>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700 gap-1">
              <Plus className="h-4 w-4" />
              FAQ 등록
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>새 FAQ 등록</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>카테고리</Label>
                  <Input placeholder="예: 서비스 이용" />
                </div>
                <div className="space-y-2">
                  <Label>노출 순서</Label>
                  <Input type="number" placeholder="1" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>질문</Label>
                <Input placeholder="질문을 입력하세요" />
              </div>
              <div className="space-y-2">
                <Label>답변</Label>
                <Textarea rows={4} placeholder="답변을 입력하세요" />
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
            FAQ 목록 ({faqList.length}건)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[60px]">순서</TableHead>
                <TableHead>카테고리</TableHead>
                <TableHead>질문</TableHead>
                <TableHead className="text-center">공개</TableHead>
                <TableHead className="text-right">관리</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {faqList
                .sort((a, b) => a.order - b.order)
                .map((faq) => (
                  <TableRow key={faq.id}>
                    <TableCell className="font-mono text-center">
                      {faq.order}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{faq.category}</Badge>
                    </TableCell>
                    <TableCell className="font-medium max-w-[300px] truncate">
                      {faq.question}
                    </TableCell>
                    <TableCell className="text-center">
                      <Switch
                        checked={faq.isPublic}
                        onCheckedChange={() => togglePublic(faq.id)}
                      />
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
                          onClick={() => deleteFaq(faq.id)}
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
