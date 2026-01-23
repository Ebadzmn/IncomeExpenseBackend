import { Response, NextFunction } from "express";
import { createCategory, getCategories } from "./category.service";
import { AppError } from "../../errors/AppError";
import { AuthRequest } from "../../middleware/auth.middleware";

export async function createCategoryHandler(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  try {
    const { name } = req.body as {
      name?: string;
    };

    if (!name) {
      throw new AppError(400, "name body te dorkar");
    }

    if (!req.user) {
      throw new AppError(401, "Unauthorized");
    }

    const category = await createCategory({
      userId: req.user.id,
      name,
    });

    return res.status(201).json({
      success: true,
      data: category,
    });
  } catch (error) {
    next(error);
  }
}

export async function getCategoriesHandler(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  try {
    if (!req.user) {
      throw new AppError(401, "Unauthorized");
    }

    const categories = await getCategories(req.user.id);

    return res.status(200).json({
      success: true,
      data: categories,
    });
  } catch (error) {
    next(error);
  }
}
