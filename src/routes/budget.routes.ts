import { Router } from "express";
import {
  createBudgetHandler,
  getBudgetSummaryHandler,
} from "../app/budget/budget.controller";
import { requireAuth } from "../middleware/auth.middleware";

const router = Router();

router.post("/budget", requireAuth, createBudgetHandler);
router.get("/budget", requireAuth, getBudgetSummaryHandler);

export default router;

