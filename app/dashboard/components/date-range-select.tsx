"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { DEFAULT_DATE_RANGE } from "@/app/dashboard/constants";

export const DateRangeSelect = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dateRange = searchParams.get("dateRange") || DEFAULT_DATE_RANGE;
  return (
    <select
      id="dateRange"
      value={dateRange}
      // disabled={isLoadingUser || !!userError} // TODO: 선행 데이터 로딩/에러 시 비활성화
      onChange={(e) =>
        router.push(`/dashboard/rsc-dashboard?dateRange=${e.target.value}`)
      }
      className="p-2 border rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <option value="7d">Last 7 Days</option>
      <option value="30d">Last 30 Days</option>
      <option value="90d">Last 90 Days</option>
    </select>
  );
};
