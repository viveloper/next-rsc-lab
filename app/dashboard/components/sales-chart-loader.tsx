import React, { use } from "react";
import { fetchSalesData } from "@/app/dashboard/api";
import { SalesChart } from "@/app/dashboard/components/sales-chart";
import { UserProfileType } from "@/app/dashboard/types";

export const SalesChartLoader = ({
  userPromise,
  dateRange,
}: {
  userPromise: Promise<UserProfileType>;
  dateRange: string;
}) => {
  const user = use(userPromise);
  const sales = use(fetchSalesData(user.id, dateRange));
  return <SalesChart sales={sales} />;
};
