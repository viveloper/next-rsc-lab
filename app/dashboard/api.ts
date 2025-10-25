// --- Mock API 함수들 ---

// 1. 사용자 프로필 (500ms 소요)
export const fetchUserProfile = async () => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  console.log("API Fetched: User Profile");
  return {
    id: "user-001",
    name: "Legacy User",
    email: "user@example.com",
  };
};

// 2. 매출 데이터 (1000ms 소요, userId 필요)
export const fetchSalesData = async (userId: string, dateRange: string) => {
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
export const fetchActivityLogs = async () => {
  await new Promise((resolve) => setTimeout(resolve, 1000));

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
