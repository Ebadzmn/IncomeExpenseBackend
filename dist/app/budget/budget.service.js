"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createBudget = createBudget;
exports.getCurrentMonthBudgetSummary = getCurrentMonthBudgetSummary;
const mongoose_1 = require("mongoose");
const budget_model_1 = require("../../DB/budget.model");
const transaction_model_1 = require("../../DB/transaction.model");
function createBudget(input) {
    const now = new Date();
    const year = now.getUTCFullYear();
    const month = now.getUTCMonth() + 1;
    return budget_model_1.BudgetModel.create({
        userId: new mongoose_1.Types.ObjectId(input.userId),
        year,
        month,
        amount: input.amount,
    }).then((doc) => ({
        id: doc.id,
        year: doc.year,
        month: doc.month,
        amount: doc.amount,
    }));
}
function getCurrentMonthBudgetSummary(userId) {
    const userObjectId = new mongoose_1.Types.ObjectId(userId);
    const now = new Date();
    const year = now.getUTCFullYear();
    const month = now.getUTCMonth() + 1;
    const startOfMonth = new Date(Date.UTC(year, month - 1, 1, 0, 0, 0, 0));
    return Promise.all([
        budget_model_1.BudgetModel.aggregate([
            {
                $match: {
                    userId: userObjectId,
                    year,
                    month,
                },
            },
            {
                $group: {
                    _id: null,
                    total: { $sum: "$amount" },
                },
            },
        ]),
        transaction_model_1.TransactionModel.aggregate([
            {
                $match: {
                    userId: userObjectId,
                    type: "expense",
                },
            },
            {
                $addFields: {
                    dateAsDate: { $toDate: "$date" },
                },
            },
            {
                $match: {
                    dateAsDate: {
                        $gte: startOfMonth,
                        $lte: now,
                    },
                },
            },
            {
                $group: {
                    _id: null,
                    total: { $sum: "$price" },
                },
            },
        ]),
    ]).then(([budgetRows, expenseRows]) => {
        const totalBudget = budgetRows[0]?.total ?? 0;
        const used = expenseRows[0]?.total ?? 0;
        return {
            totalBudget,
            used,
            remaining: totalBudget - used,
        };
    });
}
//# sourceMappingURL=budget.service.js.map