import React, { use } from "react";
import { fetchSalesData } from "@/app/dashboard/api";
import { UserProfileType } from "@/app/dashboard/types";
import { SalesChartClient } from "@/app/dashboard/components/sales-chart-client";

export const SalesChart = ({
  userPromise,
  dateRange,
}: {
  userPromise: Promise<UserProfileType>;
  dateRange: string;
}) => {
  const user = use(userPromise);
  const sales = use(fetchSalesData(user.id, dateRange));
  return <SalesChartClient sales={sales} />;
};
