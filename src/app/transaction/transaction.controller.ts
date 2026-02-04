import { Response, NextFunction } from "express";
import { Types } from "mongoose";
import { createTransaction, getTransactions } from "./transaction.service";
import { AppError } from "../../errors/AppError";
import { CategoryModel } from "../../DB/category.model";
import { TransactionType } from "../../types/transaction";
import { AuthRequest } from "../../middleware/auth.middleware";

export async function createTransactionHandler(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  try {
    const { name, categoryId, type, price } = req.body as {
      name?: string;
      categoryId?: string;
      type?: string;
      price?: number;
    };

    if (!name || !categoryId || !type || price === undefined) {
      throw new AppError(
        400,
        "name, categoryId, type, price are required"
      );
    }

    const normalizedType = type.toLowerCase() as TransactionType;

    if (normalizedType !== "income" && normalizedType !== "expense") {
      throw new AppError(400, "type must be 'income' or 'expense'");
    }

    if (!Types.ObjectId.isValid(categoryId)) {
      throw new AppError(400, "categoryId must be a valid ObjectId");
    }

    const categoryExists = await CategoryModel.exists({
      _id: new Types.ObjectId(categoryId),
    });

    if (!categoryExists) {
      throw new AppError(400, "categoryId does not exist");
    }

    if (typeof price !== "number" || Number.isNaN(price)) {
      throw new AppError(400, "price must be a number");
    }

    if (!req.user) {
      throw new AppError(401, "Unauthorized");
    }

    const transaction = await createTransaction({
      userId: req.user.id,
      name,
      categoryId,
      type: normalizedType,
      price,
    });

    return res.status(201).json({
      success: true,
      data: transaction,
    });
  } catch (error) {
    next(error);
  }
}

export async function getTransactionsHandler(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  try {
    if (!req.user) {
      throw new AppError(401, "Unauthorized");
    }

    const transactions = await getTransactions(req.user.id);

    const totalIncome = transactions
      .filter((tx) => tx.type === "income")
      .reduce((sum, tx) => sum + tx.price, 0);

    const totalExpense = transactions
      .filter((tx) => tx.type === "expense")
      .reduce((sum, tx) => sum + tx.price, 0);

    const totalBalance = totalIncome - totalExpense;

    return res.status(200).json({
      success: true,
      data: transactions,
      totalIncome,
      totalExpense,
      totalBalance,
    });
  } catch (error) {
    next(error);
  }
}
