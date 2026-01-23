"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const budget_controller_1 = require("../app/budget/budget.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = (0, express_1.Router)();
router.post("/budget", auth_middleware_1.requireAuth, budget_controller_1.createBudgetHandler);
router.get("/budget", auth_middleware_1.requireAuth, budget_controller_1.getBudgetSummaryHandler);
exports.default = router;
//# sourceMappingURL=budget.routes.js.map