import { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import dotenv from "dotenv";
import { AppError } from "../errors/AppError";

dotenv.config();

export interface AuthUser {
  id: string;
  email: string;
}

export interface AuthRequest extends Request {
  user?: AuthUser;
}

const JWT_SECRET = process.env.JWT_SECRET || "";

export function requireAuth(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  try {
    if (!JWT_SECRET) {
      throw new AppError(500, "JWT_SECRET env e set kora nei");
    }

    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new AppError(401, "Authorization header missing ba invalid");
    }

    const token = authHeader.slice("Bearer ".length).trim();

    if (!token) {
      throw new AppError(401, "Token missing");
    }

    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;

    const id = decoded.sub;
    const email = decoded.email;

    if (typeof id !== "string" || typeof email !== "string") {
      throw new AppError(401, "Token payload invalid");
    }

    req.user = {
      id,
      email,
    };

    next();
  } catch (error) {
    if (error instanceof AppError) {
      return next(error);
    }

    return next(new AppError(401, "Token verify korte problem hocche"));
  }
}

