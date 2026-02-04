export interface ExpenseChartPoint {
    date: string;
    label: string;
    amount: number;
}
export type TrendDirection = "up" | "down";
export type TrendColor = "green" | "red";
export interface ExpenseChartSummary {
    total_expense: number;
    percentage_change: number;
    trend_direction: TrendDirection;
    trend_color: TrendColor;
}
export interface ExpenseChartData {
    period: string;
    currency_symbol: string;
    summary: ExpenseChartSummary;
    chart_data: ExpenseChartPoint[];
}
//# sourceMappingURL=chart.d.ts.map