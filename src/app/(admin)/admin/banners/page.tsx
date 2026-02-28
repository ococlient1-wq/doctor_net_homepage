"use client";

import { useState } from "react";
import { banners as initialBanners } from "@/data/banners";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  ImageIcon,
  Plus,
  Pencil,
  Trash2,
  ExternalLink,
  GripVertical,
} from "lucide-react";
import { Banner } from "@/types";

export default function AdminBannersPage() {
  const [bannerList, setBannerList] = useState(initialBanners);

  const toggleActive = (id: string) => {
    setBannerList((prev) =>
      prev.map((b) => (b.id === id ? { ...b, isActive: !b.isActive } : b))
    );
  };

  const deleteBanner = (id: string) => {
    if (!confirm("이 배너를 삭제하시겠습니까?")) return;
    setBannerList((prev) => prev.filter((b) => b.id !== id));
  };

  const sorted = [...bannerList].sort((a, b) => a.order - b.order);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <ImageIcon className="h-6 w-6 text-blue-600" />
            배너 관리
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            메인 페이지 히어로 영역에 노출되는 배너를 관리합니다
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700 gap-1">
              <Plus className="h-4 w-4" />
              배너 등록
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>새 배너 등록</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>제목</Label>
                <Input placeholder="배너 제목" />
              </div>
              <div className="space-y-2">
                <Label>부제</Label>
                <Input placeholder="배너 부제" />
              </div>
              <div className="space-y-2">
                <Label>이미지 URL</Label>
                <Input placeholder="/images/banner.jpg" />
              </div>
              <div className="space-y-2">
                <Label>링크 URL</Label>
                <Input placeholder="/jobs" />
              </div>
              <div className="space-y-2">
                <Label>노출 순서</Label>
                <Input type="number" placeholder="1" />
              </div>
              <Button className="w-full bg-blue-600 hover:bg-blue-700">
                등록하기
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {sorted.map((banner) => (
          <Card
            key={banner.id}
            className={`overflow-hidden transition-shadow hover:shadow-lg ${
              !banner.isActive ? "opacity-60" : ""
            }`}
          >
            {/* 이미지 영역 */}
            <div className="relative aspect-[16/9] bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 overflow-hidden">
              <div className="absolute inset-0 flex flex-col justify-end p-4 text-white">
                <h3 className="font-bold text-lg leading-tight drop-shadow-md">
                  {banner.title}
                </h3>
                <p className="text-sm text-blue-100 mt-1 drop-shadow-md">
                  {banner.subtitle}
                </p>
              </div>

              {/* 순서 뱃지 */}
              <div className="absolute top-3 left-3">
                <Badge className="bg-black/50 text-white border-0 backdrop-blur-sm gap-1">
                  <GripVertical className="h-3 w-3" />
                  {banner.order}번
                </Badge>
              </div>

              {/* 상태 뱃지 */}
              <div className="absolute top-3 right-3">
                <Badge
                  className={`border-0 backdrop-blur-sm ${
                    banner.isActive
                      ? "bg-emerald-500/80 text-white"
                      : "bg-gray-500/80 text-white"
                  }`}
                >
                  {banner.isActive ? "활성" : "비활성"}
                </Badge>
              </div>
            </div>

            {/* 하단 정보 + 컨트롤 */}
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span className="text-blue-600 truncate max-w-[140px]">
                    {banner.linkUrl}
                  </span>
                </div>
                <span className="text-xs text-gray-400">{banner.createdAt}</span>
              </div>

              <div className="flex items-center justify-between pt-2 border-t">
                <div className="flex items-center gap-2">
                  <Label htmlFor={`active-${banner.id}`} className="text-sm">
                    노출
                  </Label>
                  <Switch
                    id={`active-${banner.id}`}
                    checked={banner.isActive}
                    onCheckedChange={() => toggleActive(banner.id)}
                  />
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Pencil className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-red-500 hover:text-red-600"
                    onClick={() => deleteBanner(banner.id)}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {bannerList.length === 0 && (
        <div className="text-center py-20 text-gray-400">
          <ImageIcon className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p className="text-lg font-medium">등록된 배너가 없습니다</p>
          <p className="text-sm mt-1">새 배너를 등록해 주세요</p>
        </div>
      )}
    </div>
  );
}
