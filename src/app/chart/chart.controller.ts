import { Response, NextFunction } from "express";
import { getExpenseChart } from "./chart.service";
import { AppError } from "../../errors/AppError";
import { AuthRequest } from "../../middleware/auth.middleware";

export async function getExpenseChartHandler(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  try {
    if (!req.user) {
      throw new AppError(401, "Unauthorized");
    }

    const data = await getExpenseChart(req.user.id);

    return res.status(200).json({
      status: "success",
      data,
    });
  } catch (error) {
    next(error);
  }
}

