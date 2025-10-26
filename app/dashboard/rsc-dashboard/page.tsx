// app/dashboard/rsc-dashboard/page.tsx
import React, { Suspense } from "react";
import { fetchActivityLogs, fetchUserProfile } from "@/app/dashboard/api";
import { UserProfile } from "@/app/dashboard/components/user-profile";
import { ActiveLogs } from "@/app/dashboard/components/active-logs";
import { DateRangeSelect } from "@/app/dashboard/components/date-range-select";
import { SalesChartLoader } from "@/app/dashboard/components/sales-chart-loader";
import { Skeleton } from "@/app/dashboard/components/skeleton";
import { DEFAULT_DATE_RANGE } from "@/app/dashboard/constants";

/**
 * 미션 2: "최종 레거시" 대시보드 (TailwindCSS 버전)
 * - 모든 로직은 동일하며, styled-jsx만 TailwindCSS로 변경됨.
 */
export default async function RSCDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ dateRange?: string }>;
}) {
  const dateRange = (await searchParams).dateRange || DEFAULT_DATE_RANGE;
  const userPromise = fetchUserProfile();
  const logsPromise = fetchActivityLogs();

  return (
    <div className="max-w-4xl mx-auto p-6 font-sans">
      <header className="pb-4 mb-6 border-b">
        <h1 className="text-3xl font-bold">RSC Dashboard</h1>
        <p className="text-gray-600">Refactoring</p>
      </header>

      {/* 1. 사용자 프로필 섹션 */}
      <section className="mb-8 p-4 border rounded-lg shadow-sm">
        <h2 className="text-2xl font-semibold mb-4">User Profile</h2>
        <Suspense fallback={<Skeleton />}>
          <UserProfile userPromise={userPromise} />
        </Suspense>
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
          <DateRangeSelect />
        </div>
        <Suspense fallback={<Skeleton />}>
          <SalesChartLoader userPromise={userPromise} dateRange={dateRange} />
        </Suspense>
      </section>

      {/* 3. 활동 로그 섹션 */}
      <section className="mb-8 p-4 border rounded-lg shadow-sm">
        <h2 className="text-2xl font-semibold mb-4">Activity Logs</h2>
        <Suspense fallback={<Skeleton />}>
          <ActiveLogs logsPromise={logsPromise} />
        </Suspense>
      </section>
    </div>
  );
}
