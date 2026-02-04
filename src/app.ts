// @ts-ignore
import express, { Application, Request, Response, NextFunction } from "express";
import cors from "cors";
// @ts-ignore
import morgan from "morgan";
import postRoutes from "./routes/post.routes";
import categoryRoutes from "./routes/category.routes";
import transactionRoutes from "./routes/transaction.routes";
import budgetRoutes from "./routes/budget.routes";
import chartRoutes from "./routes/chart.routes";
import authRoutes from "./routes/auth.routes";
import { AppError } from "./errors/AppError";

const app: Application = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

app.use("/api/v1", postRoutes);
app.use("/api/v1", categoryRoutes);
app.use("/api/v1", transactionRoutes);
app.use("/api/v1", budgetRoutes);
app.use("/api/v1", chartRoutes);
app.use("/api/v1", authRoutes);

app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({ status: "ok" });
});

app.use(
  (
    err: unknown,
    _req: Request,
    res: Response,
    _next: NextFunction
  ) => {
    if (err instanceof AppError) {
      return res.status(err.statusCode).json({
        success: false,
        message: err.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
);

export default app;
