import { Router } from "express";
import { getExpenseChartHandler } from "../app/chart/chart.controller";
import { requireAuth } from "../middleware/auth.middleware";

const router = Router();

router.get("/chart/expense", requireAuth, getExpenseChartHandler);

export default router;

