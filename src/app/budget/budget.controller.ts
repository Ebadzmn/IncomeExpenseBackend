import { Response, NextFunction } from "express";
import { createBudget, getCurrentMonthBudgetSummary } from "./budget.service";
import { AppError } from "../../errors/AppError";
import { AuthRequest } from "../../middleware/auth.middleware";

export async function createBudgetHandler(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  try {
    const { amount } = req.body as {
      amount?: number;
    };

    if (amount === undefined) {
      throw new AppError(400, "amount body te dorkar");
    }

    if (typeof amount !== "number" || Number.isNaN(amount) || amount < 0) {
      throw new AppError(400, "amount positive number hote hobe");
    }

    if (!req.user) {
      throw new AppError(401, "Unauthorized");
    }

    const budget = await createBudget({
      userId: req.user.id,
      amount,
    });

    return res.status(201).json({
      success: true,
      data: budget,
    });
  } catch (error) {
    next(error);
  }
}

export async function getBudgetSummaryHandler(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  try {
    if (!req.user) {
      throw new AppError(401, "Unauthorized");
    }

    const summary = await getCurrentMonthBudgetSummary(req.user.id);

    return res.status(200).json({
      success: true,
      data: summary,
    });
  } catch (error) {
    next(error);
  }
}

