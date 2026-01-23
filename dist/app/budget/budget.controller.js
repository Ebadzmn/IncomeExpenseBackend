"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createBudgetHandler = createBudgetHandler;
exports.getBudgetSummaryHandler = getBudgetSummaryHandler;
const budget_service_1 = require("./budget.service");
const AppError_1 = require("../../errors/AppError");
async function createBudgetHandler(req, res, next) {
    try {
        const { amount } = req.body;
        if (amount === undefined) {
            throw new AppError_1.AppError(400, "amount body te dorkar");
        }
        if (typeof amount !== "number" || Number.isNaN(amount) || amount < 0) {
            throw new AppError_1.AppError(400, "amount positive number hote hobe");
        }
        if (!req.user) {
            throw new AppError_1.AppError(401, "Unauthorized");
        }
        const budget = await (0, budget_service_1.createBudget)({
            userId: req.user.id,
            amount,
        });
        return res.status(201).json({
            success: true,
            data: budget,
        });
    }
    catch (error) {
        next(error);
    }
}
async function getBudgetSummaryHandler(req, res, next) {
    try {
        if (!req.user) {
            throw new AppError_1.AppError(401, "Unauthorized");
        }
        const summary = await (0, budget_service_1.getCurrentMonthBudgetSummary)(req.user.id);
        return res.status(200).json({
            success: true,
            data: summary,
        });
    }
    catch (error) {
        next(error);
    }
}
//# sourceMappingURL=budget.controller.js.map