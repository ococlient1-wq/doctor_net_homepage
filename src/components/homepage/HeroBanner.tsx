"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { banners } from "@/data/banners";

export function HeroBanner() {
  const activeBanners = banners.filter((b) => b.isActive);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % activeBanners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [activeBanners.length]);

  const banner = activeBanners[current];
  if (!banner) return null;

  return (
    <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white">
      <div className="absolute inset-0 bg-[url('/images/pattern.svg')] opacity-10" />
      <div className="container mx-auto px-4 py-20 md:py-28 relative">
        <div className="max-w-2xl">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
            {banner.title}
          </h1>
          <p className="text-lg md:text-xl text-blue-100 mb-8">
            {banner.subtitle}
          </p>
          <div className="flex gap-3">
            <Link
              href={banner.linkUrl}
              className="inline-flex items-center justify-center rounded-md px-6 h-10 text-sm font-semibold bg-white text-blue-600 hover:bg-blue-50 transition-colors"
            >
              채용공고 보기
            </Link>
            <Link
              href="/auth/register"
              className="inline-flex items-center justify-center rounded-md px-6 h-10 text-sm font-medium border border-white text-white bg-transparent hover:bg-white/10 transition-colors"
            >
              회원가입
            </Link>
          </div>
        </div>

        {activeBanners.length > 1 && (
          <div className="absolute bottom-6 right-6 flex items-center gap-2">
            <button
              onClick={() =>
                setCurrent(
                  (prev) =>
                    (prev - 1 + activeBanners.length) % activeBanners.length
                )
              }
              className="p-1.5 rounded-full bg-white/20 hover:bg-white/30 transition"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="text-sm tabular-nums">
              {current + 1} / {activeBanners.length}
            </span>
            <button
              onClick={() =>
                setCurrent((prev) => (prev + 1) % activeBanners.length)
              }
              className="p-1.5 rounded-full bg-white/20 hover:bg-white/30 transition"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
