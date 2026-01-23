import { Types } from "mongoose";
import { Transaction, TransactionType } from "../../types/transaction";
import { TransactionModel } from "../../DB/transaction.model";

export function createTransaction(input: {
  userId: string;
  name: string;
  categoryId: string;
  type: TransactionType;
  price: number;
}): Promise<Transaction> {
  return TransactionModel.create({
    userId: new Types.ObjectId(input.userId),
    name: input.name,
    categoryId: new Types.ObjectId(input.categoryId),
    type: input.type,
    price: input.price,
    date: new Date(),
  }).then((doc) => ({
    id: doc.id,
    name: doc.name,
    categoryId: doc.categoryId.toString(),
    type: doc.type,
    price: doc.price,
    date: doc.date.toISOString(),
  }));
}

export function getTransactions(userId: string): Promise<Transaction[]> {
  return TransactionModel.aggregate([
    {
      $match: {
        userId: new Types.ObjectId(userId),
      },
    },
    {
      $lookup: {
        from: "categories",
        localField: "categoryId",
        foreignField: "_id",
        as: "category",
      },
    },
    {
      $unwind: {
        path: "$category",
        preserveNullAndEmptyArrays: true,
      },
    },
    {
      $project: {
        _id: 1,
        name: 1,
        type: 1,
        price: 1,
        date: 1,
        categoryId: "$category._id",
        categoryName: "$category.name",
      },
    },
  ]).then((rows) =>
    rows.map((row) => ({
      id: row._id.toString(),
      name: row.name,
      categoryId: row.categoryId ? String(row.categoryId) : "",
      type: row.type,
      price: row.price,
      date: new Date(row.date).toISOString(),
      categoryName: row.categoryName,
    }))
  );
}
