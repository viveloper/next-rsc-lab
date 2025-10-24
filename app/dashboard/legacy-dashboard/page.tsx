// app/dashboard/legacy-dashboard/page.tsx
"use client";

import React, { useState, useEffect } from "react";
// 1. "무거운 차트 라이브러리"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

// --- Mock API 함수들 ---
// (API 로직은 이전과 동일)

// 1. 사용자 프로필 (500ms 소요)
const fetchUserProfile = async () => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  console.log("API Fetched: User Profile");
  return {
    id: "user-001",
    name: "Legacy User",
    email: "user@example.com",
  };
};

// 2. 매출 데이터 (1000ms 소요, userId 필요)
const fetchSalesData = async (userId: string, dateRange: string) => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  console.log(`API Fetched: Sales Data for user ${userId} (${dateRange})`);

  let salesAmount = 0;
  if (dateRange === "7d") salesAmount = 7000;
  else if (dateRange === "30d") salesAmount = 35000;
  else if (dateRange === "90d") salesAmount = 110000;

  const chartData = [
    { name: "Day 1", sales: Math.random() * 1000 + 200 },
    { name: "Day 2", sales: Math.random() * 1000 + 300 },
    { name: "Day 3", sales: Math.random() * 1000 + 500 },
    { name: "Day 4", sales: Math.random() * 1000 + 400 },
    { name: "Day 5", sales: Math.random() * 1000 + 600 },
    { name: "Day 6", sales: Math.random() * 1000 + 800 },
    { name: "Day 7", sales: salesAmount / 10 },
  ];

  return {
    period: dateRange,
    salesAmount: salesAmount,
    chartData: chartData,
  };
};

// 3. 최근 활동 로그 (1500ms 소요, 50% 확률로 에러 발생)
const fetchActivityLogs = async () => {
  await new Promise((resolve) => setTimeout(resolve, 1500));

  if (Math.random() > 0.5) {
    console.error("API Error: Failed to fetch activity logs!");
    throw new Error("Failed to fetch activity logs due to a server hiccup.");
  }

  console.log("API Fetched: Activity Logs");
  return [
    {
      id: "log-1",
      timestamp: "2025-10-24T10:10:00Z",
      message: "New sale: $150",
    },
    { id: "log-2", timestamp: "2025-10-24T09:30:00Z", message: "User login" },
    {
      id: "log-3",
      timestamp: "2025-10-23T18:00:00Z",
      message: "Product updated",
    },
  ];
};

// --- 타입 정의 (동일) ---
interface UserProfile {
  id: string;
  name: string;
  email: string;
}

interface SalesData {
  period: string;
  salesAmount: number;
  chartData: { name: string; sales: number }[];
}

interface ActivityLog {
  id: string;
  timestamp: string;
  message: string;
}

/**
 * 미션 2: "최종 레거시" 대시보드 (TailwindCSS 버전)
 * - 모든 로직은 동일하며, styled-jsx만 TailwindCSS로 변경됨.
 */
export default function LegacyDashboardPage() {
  // 1. "useState 떡칠" (데이터 상태)
  const [user, setUser] = useState<UserProfile | null>(null);
  const [sales, setSales] = useState<SalesData | null>(null);
  const [logs, setLogs] = useState<ActivityLog[]>([]);

  // 2. "useState 떡칠" (로딩 상태)
  const [isLoadingUser, setIsLoadingUser] = useState(true);
  const [isLoadingSales, setIsLoadingSales] = useState(true);
  const [isLoadingLogs, setIsLoadingLogs] = useState(true);

  // 3. "useState 떡칠" (개별 에러 상태)
  const [userError, setUserError] = useState<Error | null>(null);
  const [salesError, setSalesError] = useState<Error | null>(null);
  const [logsError, setLogsError] = useState<Error | null>(null);

  // 인터랙션 상태
  const [dateRange, setDateRange] = useState("7d");

  // 4. "useEffect 떡칠" - (이전과 동일)
  useEffect(() => {
    console.log("Effect 1: Fetching user profile... (Client)");
    setIsLoadingUser(true);
    setUserError(null);
    fetchUserProfile()
      .then((data) => setUser(data))
      .catch((err) => setUserError(err as Error))
      .finally(() => setIsLoadingUser(false));
  }, []);

  useEffect(() => {
    console.log("Effect 2: Fetching activity logs... (Client)");
    setIsLoadingLogs(true);
    setLogsError(null);
    fetchActivityLogs()
      .then((data) => setLogs(data))
      .catch((err) => setLogsError(err as Error))
      .finally(() => setIsLoadingLogs(false));
  }, []);

  // ⭐️ 3. 워터폴 의존성 (이전과 동일)
  useEffect(() => {
    if (user) {
      console.log(
        `Effect 3: Fetching sales data for ${dateRange} (User: ${user.id})... (Client)`,
      );
      setIsLoadingSales(true);
      setSalesError(null);

      fetchSalesData(user.id, dateRange)
        .then((data) => setSales(data))
        .catch((err) => setSalesError(err as Error))
        .finally(() => setIsLoadingSales(false));
    }
  }, [user, dateRange]);

  // --- 헬퍼 컴포넌트 (TailwindCSS 적용) ---
  const Skeleton = () => (
    <div
      className="flex items-center justify-center h-64 p-4
                 bg-gray-100 rounded-lg text-gray-500 animate-pulse"
    >
      <p>Loading...</p>
    </div>
  );

  const ErrorMessage = ({ message }: { message: string }) => (
    <div
      className="flex items-center justify-center h-64 p-4
                 bg-red-50 border border-red-200 rounded-lg text-red-700"
    >
      <p>Error: {message}</p>
    </div>
  );

  // --- TailwindCSS가 적용된 렌더링 ---
  return (
    <div className="max-w-4xl mx-auto p-6 font-sans">
      <header className="pb-4 mb-6 border-b">
        <h1 className="text-3xl font-bold">
          Legacy Dashboard (The Final Boss)
        </h1>
        <p className="text-gray-600">
          Problems: Waterfall, Heavy Lib, Manual Loading/Error States
        </p>
      </header>

      {/* 1. 사용자 프로필 섹션 */}
      <section className="mb-8 p-4 border rounded-lg shadow-sm">
        <h2 className="text-2xl font-semibold mb-4">User Profile</h2>

        {/* "지옥의 3단 논법" 1 */}
        {isLoadingUser ? (
          <Skeleton />
        ) : userError ? (
          <ErrorMessage message={userError.message} />
        ) : (
          <div className="p-4 bg-gray-50 rounded-md">
            <p>
              Name: {user?.name} (ID: {user?.id})
            </p>
            <p>Email: {user?.email}</p>
          </div>
        )}
      </section>

      {/* 2. 인터랙티브 차트 섹션 */}
      <section className="mb-8 p-4 border rounded-lg shadow-sm">
        <h2 className="text-2xl font-semibold mb-4">
          Sales Data (Interactive Chart Area)
        </h2>

        <div className="mb-4">
          <label htmlFor="dateRange" className="mr-2 font-medium">
            Select Period:
          </label>
          <select
            id="dateRange"
            value={dateRange}
            disabled={isLoadingUser || !!userError} // 선행 데이터 로딩/에러 시 비활성화
            onChange={(e) => setDateRange(e.target.value)}
            className="p-2 border rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
          </select>
        </div>

        {/* "지옥의 3단 논법" 2 (더 복잡함) */}
        {isLoadingUser ? (
          <Skeleton /> // 선행 데이터 로딩 중
        ) : userError ? (
          <ErrorMessage message="User data failed, cannot load sales." /> // 선행 데이터 에러
        ) : isLoadingSales ? (
          <Skeleton /> // 본 데이터 로딩 중
        ) : salesError ? (
          <ErrorMessage message={salesError.message} /> // 본 데이터 에러
        ) : (
          <div className="p-4 bg-gray-50 rounded-md min-h-[250px]">
            <h3 className="text-xl font-medium">
              Total Sales ({sales?.period}): ${sales?.salesAmount}
            </h3>
            {/* "무거운 차트 라이브러리" 렌더링 영역 */}
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={sales?.chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="sales"
                  stroke="#8884d8"
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </section>

      {/* 3. 활동 로그 섹션 */}
      <section className="mb-8 p-4 border rounded-lg shadow-sm">
        <h2 className="text-2xl font-semibold mb-4">Activity Logs</h2>

        {/* "지옥의 3단 논법" 3 */}
        {isLoadingLogs ? (
          <Skeleton />
        ) : logsError ? (
          <ErrorMessage message={logsError.message} />
        ) : (
          <div className="p-4 bg-gray-50 rounded-md">
            <ul className="list-disc list-inside space-y-1">
              {logs.map((log) => (
                <li key={log.id}>
                  [{new Date(log.timestamp).toLocaleTimeString()}] {log.message}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* <style jsx global> ... </style> 블록이 제거되었습니다. */}
    </div>
  );
}
