import { Banner } from "@/types";

export const banners: Banner[] = [
  {
    id: "b1",
    title: "닥터넷과 함께하는 새로운 커리어",
    subtitle: "전국 주요 병원의 최신 채용공고를 확인하세요",
    imageUrl: "/images/banner-1.jpg",
    linkUrl: "/jobs",
    isActive: true,
    order: 1,
    createdAt: "2026-01-01",
  },
  {
    id: "b2",
    title: "전문의를 위한 맞춤형 채용",
    subtitle: "진료과목별 최적의 포지션을 찾아드립니다",
    imageUrl: "/images/banner-2.jpg",
    linkUrl: "/jobs",
    isActive: true,
    order: 2,
    createdAt: "2026-01-15",
  },
  {
    id: "b3",
    title: "제주·지방 병원 특별 채용전",
    subtitle: "관사 제공, 이전비 지원 등 파격 조건",
    imageUrl: "/images/banner-3.jpg",
    linkUrl: "/jobs?region=제주",
    isActive: true,
    order: 3,
    createdAt: "2026-02-01",
  },
];
