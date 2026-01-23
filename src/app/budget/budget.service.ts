import { Types } from "mongoose";
import { Budget, BudgetSummary } from "../../types/budget";
import { BudgetModel } from "../../DB/budget.model";
import { TransactionModel } from "../../DB/transaction.model";

export function createBudget(input: {
  userId: string;
  amount: number;
}): Promise<Budget> {
  const now = new Date();
  const year = now.getUTCFullYear();
  const month = now.getUTCMonth() + 1;

  return BudgetModel.create({
    userId: new Types.ObjectId(input.userId),
    year,
    month,
    amount: input.amount,
  }).then((doc) => ({
    id: doc.id,
    year: doc.year,
    month: doc.month,
    amount: doc.amount,
  }));
}

export function getCurrentMonthBudgetSummary(
  userId: string
): Promise<BudgetSummary> {
  const userObjectId = new Types.ObjectId(userId);

  const now = new Date();
  const year = now.getUTCFullYear();
  const month = now.getUTCMonth() + 1;

  const startOfMonth = new Date(Date.UTC(year, month - 1, 1, 0, 0, 0, 0));

  return Promise.all([
    BudgetModel.aggregate([
      {
        $match: {
          userId: userObjectId,
          year,
          month,
        },
      },
      {
        $group: {
          _id: null,
          total: { $sum: "$amount" },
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
            $gte: startOfMonth,
            $lte: now,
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
  ]).then(([budgetRows, expenseRows]) => {
    const totalBudget =
      (budgetRows as { _id: null; total: number }[])[0]?.total ?? 0;

    const used =
      (expenseRows as { _id: null; total: number }[])[0]?.total ?? 0;

    return {
      totalBudget,
      used,
      remaining: totalBudget - used,
    };
  });
}

