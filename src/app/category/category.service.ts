import { Types } from "mongoose";
import { Category } from "../../types/category";
import { CategoryModel } from "../../DB/category.model";
import { TransactionModel } from "../../DB/transaction.model";

export function createCategory(input: {
  userId: string;
  name: string;
}): Promise<Category> {
  return CategoryModel.create({
    userId: new Types.ObjectId(input.userId),
    name: input.name,
  }).then((doc) => ({
    id: doc.id,
    name: doc.name,
    monthlyExpense: 0,
    monthlyIncome: 0,
  }));
}

export function getCategories(userId: string): Promise<Category[]> {
  const userObjectId = new Types.ObjectId(userId);

  const startOfMonth = new Date();
  startOfMonth.setUTCDate(1);
  startOfMonth.setUTCHours(0, 0, 0, 0);

  const now = new Date();

  return Promise.all([
    CategoryModel.find({
      userId: userObjectId,
    }),
    TransactionModel.aggregate([
      {
        $match: {
          userId: userObjectId,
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
          _id: "$categoryId",
          totalExpense: {
            $sum: {
              $cond: [{ $eq: ["$type", "expense"] }, "$price", 0],
            },
          },
          totalIncome: {
            $sum: {
              $cond: [{ $eq: ["$type", "income"] }, "$price", 0],
            },
          },
        },
      },
    ]),
  ]).then(([categories, summaryRows]) => {
    const summaryMap = new Map<
      string,
      { totalExpense: number; totalIncome: number }
    >();

    for (const row of summaryRows as {
      _id: Types.ObjectId;
      totalExpense: number;
      totalIncome: number;
    }[]) {
      summaryMap.set(row._id.toString(), {
        totalExpense: row.totalExpense,
        totalIncome: row.totalIncome,
      });
    }

    return categories.map((doc) => {
      const summary = summaryMap.get(doc._id.toString());

      return {
        id: doc.id,
        name: doc.name,
        monthlyExpense: summary?.totalExpense ?? 0,
        monthlyIncome: summary?.totalIncome ?? 0,
      };
    });
  });
}
