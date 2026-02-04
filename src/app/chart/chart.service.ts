import { Types } from "mongoose";
import { TransactionModel } from "../../DB/transaction.model";
import { ExpenseChartData, ExpenseChartPoint } from "../../types/chart";

export function getExpenseChart(userId: string): Promise<ExpenseChartData> {
  const userObjectId = new Types.ObjectId(userId);

  const now = new Date();
  const year = now.getUTCFullYear();
  const monthIndex = now.getUTCMonth();
  const month = monthIndex + 1;

  const startOfCurrentMonth = new Date(Date.UTC(year, monthIndex, 1, 0, 0, 0, 0));
  const startOfNextMonth = new Date(Date.UTC(year, monthIndex + 1, 1, 0, 0, 0, 0));

  const prevMonthIndex = monthIndex - 1;
  const prevMonthYear = prevMonthIndex < 0 ? year - 1 : year;
  const normalizedPrevMonthIndex = (prevMonthIndex + 12) % 12;
  const startOfPrevMonth = new Date(
    Date.UTC(prevMonthYear, normalizedPrevMonthIndex, 1, 0, 0, 0, 0)
  );
  const startOfPrevNextMonth = new Date(
    Date.UTC(prevMonthYear, normalizedPrevMonthIndex + 1, 1, 0, 0, 0, 0)
  );

  return Promise.all([
    TransactionModel.aggregate([
      {
        $match: {
          userId: userObjectId,
          type: "expense",
        },
      },
      {
        $addFields: {
          dateAsDate: { $toDate: "$date" },
        },
      },
      {
        $match: {
          dateAsDate: {
            $gte: startOfCurrentMonth,
            $lt: startOfNextMonth,
          },
        },
      },
      {
        $group: {
          _id: {
            year: { $year: "$dateAsDate" },
            month: { $month: "$dateAsDate" },
            day: { $dayOfMonth: "$dateAsDate" },
          },
          total: { $sum: "$price" },
        },
      },
      {
        $sort: {
          "_id.year": 1,
          "_id.month": 1,
          "_id.day": 1,
        },
      },
    ]),
    TransactionModel.aggregate([
      {
        $match: {
          userId: userObjectId,
          type: "expense",
        },
      },
      {
        $addFields: {
          dateAsDate: { $toDate: "$date" },
        },
      },
      {
        $match: {
          dateAsDate: {
            $gte: startOfPrevMonth,
            $lt: startOfPrevNextMonth,
          },
        },
      },
      {
        $group: {
          _id: null,
          total: { $sum: "$price" },
        },
      },
    ]),
  ]).then(([currentRows, prevRows]) => {
    const monthNames = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];

    const period = `${monthNames[monthIndex]} ${year}`;

    const chartData: ExpenseChartPoint[] = (currentRows as {
      _id: { year: number; month: number; day: number };
      total: number;
    }[]).map((row) => {
      const day = row._id.day;
      const dateStr = `${row._id.year}-${String(row._id.month).padStart(
        2,
        "0"
      )}-${String(day).padStart(2, "0")}`;
      const monthName = monthNames[row._id.month - 1] ?? "";
      const label = `${day} ${monthName.slice(0, 3)}`;

      return {
        date: dateStr,
        label,
        amount: row.total,
      };
    });

    const totalExpense = chartData.reduce(
      (sum, point) => sum + point.amount,
      0
    );

    const prevTotal =
      (prevRows as { _id: null; total: number }[])[0]?.total ?? 0;

    let percentageChange = 0;
    if (prevTotal > 0) {
      percentageChange = ((totalExpense - prevTotal) / prevTotal) * 100;
    }

    const trendDirection: "up" | "down" =
      totalExpense >= prevTotal ? "up" : "down";
    const trendColor: "green" | "red" =
      trendDirection === "up" ? "green" : "red";

    return {
      period,
      currency_symbol: "$",
      summary: {
        total_expense: totalExpense,
        percentage_change: Number(percentageChange.toFixed(1)),
        trend_direction: trendDirection,
        trend_color: trendColor,
      },
      chart_data: chartData,
    };
  });
}
