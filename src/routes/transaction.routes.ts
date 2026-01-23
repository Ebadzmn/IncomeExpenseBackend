import { Router } from "express";
import {
  createTransactionHandler,
  getTransactionsHandler,
} from "../app/transaction/transaction.controller";
import { requireAuth } from "../middleware/auth.middleware";

const router = Router();

router.post("/transactions", requireAuth, createTransactionHandler);
router.get("/transactions", requireAuth, getTransactionsHandler);

export default router;
