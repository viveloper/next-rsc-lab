"use client";

import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { SalesDataType } from "@/app/dashboard/types";

export type SalesChartInnerProps = { sales: SalesDataType };

export default function SalesChartImpl({ sales }: SalesChartInnerProps) {
  return (
    <div className="p-4 bg-gray-50 rounded-md min-h-[250px]">
      <h3 className="text-xl font-medium">
        Total Sales ({sales.period}): ${sales.salesAmount}
      </h3>
      {/* "무거운 차트 라이브러리" 렌더링 영역 */}
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={sales.chartData}>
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
  );
}
