import { Router } from "express";
import {
  createCategoryHandler,
  getCategoriesHandler,
} from "../app/category/category.controller";
import { requireAuth } from "../middleware/auth.middleware";

const router = Router();

router.post("/categories", requireAuth, createCategoryHandler);
router.get("/categories", requireAuth, getCategoriesHandler);

export default router;
