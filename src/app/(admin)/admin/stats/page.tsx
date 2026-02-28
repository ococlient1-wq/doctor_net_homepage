"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { jobs } from "@/data/jobs";
import { BarChart3 } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend,
  AreaChart,
  Area,
} from "recharts";

const dailyVisitors = [
  { date: "2/22", 방문자: 145, 페이지뷰: 420 },
  { date: "2/23", 방문자: 168, 페이지뷰: 510 },
  { date: "2/24", 방문자: 132, 페이지뷰: 380 },
  { date: "2/25", 방문자: 189, 페이지뷰: 560 },
  { date: "2/26", 방문자: 201, 페이지뷰: 610 },
  { date: "2/27", 방문자: 176, 페이지뷰: 490 },
  { date: "2/28", 방문자: 155, 페이지뷰: 440 },
];

const monthlyApps = [
  { month: "9월", 지원: 45 },
  { month: "10월", 지원: 62 },
  { month: "11월", 지원: 58 },
  { month: "12월", 지원: 71 },
  { month: "1월", 지원: 89 },
  { month: "2월", 지원: 103 },
];

const departmentStats = [
  { name: "내과", value: 25 },
  { name: "정형외과", value: 18 },
  { name: "소아청소년과", value: 15 },
  { name: "피부과", value: 12 },
  { name: "응급의학과", value: 10 },
  { name: "기타", value: 20 },
];

const topJobs = jobs
  .filter((j) => j.isPublic)
  .sort((a, b) => b.viewCount - a.viewCount)
  .slice(0, 8)
  .map((j) => ({ name: j.title.substring(0, 12), 조회수: j.viewCount }));

const COLORS = [
  "#2563EB",
  "#10B981",
  "#F59E0B",
  "#8B5CF6",
  "#EF4444",
  "#06B6D4",
];

export default function AdminStatsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold flex items-center gap-2">
        <BarChart3 className="h-6 w-6 text-blue-600" />
        통계
      </h1>

      <Tabs defaultValue="visitors">
        <TabsList>
          <TabsTrigger value="visitors">방문자</TabsTrigger>
          <TabsTrigger value="applications">지원 현황</TabsTrigger>
          <TabsTrigger value="jobs">공고 분석</TabsTrigger>
        </TabsList>

        <TabsContent value="visitors" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">일별 방문자 / 페이지뷰</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <AreaChart data={dailyVisitors}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="date" fontSize={12} />
                  <YAxis fontSize={12} />
                  <Tooltip />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="페이지뷰"
                    fill="#DBEAFE"
                    stroke="#2563EB"
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="방문자"
                    fill="#D1FAE5"
                    stroke="#10B981"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-5 text-center">
                <p className="text-sm text-gray-500">오늘 방문자</p>
                <p className="text-3xl font-bold text-blue-600">155</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-5 text-center">
                <p className="text-sm text-gray-500">이번 주 방문자</p>
                <p className="text-3xl font-bold text-emerald-600">1,166</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-5 text-center">
                <p className="text-sm text-gray-500">이번 달 방문자</p>
                <p className="text-3xl font-bold text-purple-600">4,520</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="applications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">월별 지원 추이</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={monthlyApps}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" fontSize={12} />
                  <YAxis fontSize={12} />
                  <Tooltip />
                  <Bar
                    dataKey="지원"
                    fill="#2563EB"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">진료과목별 지원 분포</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={departmentStats}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    dataKey="value"
                    label={({ name, percent }: { name?: string; percent?: number }) =>
                      `${name ?? ""} ${((percent ?? 0) * 100).toFixed(0)}%`
                    }
                    fontSize={11}
                  >
                    {departmentStats.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="jobs" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">공고별 조회수 TOP 8</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={topJobs} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis type="number" fontSize={12} />
                  <YAxis dataKey="name" type="category" fontSize={11} width={100} />
                  <Tooltip />
                  <Bar
                    dataKey="조회수"
                    fill="#2563EB"
                    radius={[0, 4, 4, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
