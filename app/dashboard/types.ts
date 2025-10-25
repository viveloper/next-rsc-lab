// --- 타입 정의 ---
export interface UserProfileType {
    id: string;
    name: string;
    email: string;
}

export interface SalesDataType {
    period: string;
    salesAmount: number;
    chartData: { name: string; sales: number }[];
}

export interface ActivityLogType {
    id: string;
    timestamp: string;
    message: string;
}