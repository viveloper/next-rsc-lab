"use client";

import dynamic from "next/dynamic";
import { SalesChartInnerProps } from "@/app/dashboard/components/sales-chart-impl";

const SalesChartImpl = dynamic(
  () => import("@/app/dashboard/components/sales-chart-impl"),
  {
    ssr: false,
    loading: () => (
      <div className="h-[250px] animate-pulse bg-gray-100 rounded-md" />
    ),
  },
);

export const SalesChartClient = (props: SalesChartInnerProps) => {
  return <SalesChartImpl {...props} />;
};
