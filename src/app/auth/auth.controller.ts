import { Request, Response, NextFunction } from "express";
import { signup, login } from "./auth.service";
import { AppError } from "../../errors/AppError";

export async function signupHandler(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { name, email, password } = req.body as {
      name?: string;
      email?: string;
      password?: string;
    };

    if (!name || !email || !password) {
      throw new AppError(
        400,
        "name, email, password sob body te dorkar"
      );
    }

    try {
      const result = await signup({
        name,
        email,
        password,
      });

      return res.status(201).json({
        success: true,
        data: result.user,
        token: result.token,
      });
    } catch (error: unknown) {
      if (error instanceof Error) {
        if (error.message === "EMAIL_TAKEN") {
          throw new AppError(400, "ei email diye user age thekei ache");
        }

        if (error.message === "JWT_SECRET_MISSING") {
          throw new AppError(500, "JWT_SECRET env e set kora nei");
        }
      }

      throw error;
    }
  } catch (error) {
    next(error);
  }
}

export async function loginHandler(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { email, password } = req.body as {
      email?: string;
      password?: string;
    };

    if (!email || !password) {
      throw new AppError(
        400,
        "email, password sob body te dorkar"
      );
    }

    try {
      const result = await login({
        email,
        password,
      });

      return res.status(200).json({
        success: true,
        data: result.user,
        token: result.token,
      });
    } catch (error: unknown) {
      if (error instanceof Error) {
        if (error.message === "INVALID_CREDENTIALS") {
          throw new AppError(401, "email ba password thik na");
        }

        if (error.message === "JWT_SECRET_MISSING") {
          throw new AppError(500, "JWT_SECRET env e set kora nei");
        }
      }

      throw error;
    }
  } catch (error) {
    next(error);
  }
}

