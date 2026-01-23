"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createCategory = createCategory;
exports.getCategories = getCategories;
const mongoose_1 = require("mongoose");
const category_model_1 = require("../../DB/category.model");
const transaction_model_1 = require("../../DB/transaction.model");
function createCategory(input) {
    return category_model_1.CategoryModel.create({
        userId: new mongoose_1.Types.ObjectId(input.userId),
        name: input.name,
    }).then((doc) => ({
        id: doc.id,
        name: doc.name,
        monthlyExpense: 0,
        monthlyIncome: 0,
    }));
}
function getCategories(userId) {
    const userObjectId = new mongoose_1.Types.ObjectId(userId);
    const startOfMonth = new Date();
    startOfMonth.setUTCDate(1);
    startOfMonth.setUTCHours(0, 0, 0, 0);
    const now = new Date();
    return Promise.all([
        category_model_1.CategoryModel.find({
            userId: userObjectId,
        }),
        transaction_model_1.TransactionModel.aggregate([
            {
                $match: {
                    userId: userObjectId,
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
                    _id: "$categoryId",
                    totalExpense: {
                        $sum: {
                            $cond: [{ $eq: ["$type", "expense"] }, "$price", 0],
                        },
                    },
                    totalIncome: {
                        $sum: {
                            $cond: [{ $eq: ["$type", "income"] }, "$price", 0],
                        },
                    },
                },
            },
        ]),
    ]).then(([categories, summaryRows]) => {
        const summaryMap = new Map();
        for (const row of summaryRows) {
            summaryMap.set(row._id.toString(), {
                totalExpense: row.totalExpense,
                totalIncome: row.totalIncome,
            });
        }
        return categories.map((doc) => {
            const summary = summaryMap.get(doc._id.toString());
            return {
                id: doc.id,
                name: doc.name,
                monthlyExpense: summary?.totalExpense ?? 0,
                monthlyIncome: summary?.totalIncome ?? 0,
            };
        });
    });
}
//# sourceMappingURL=category.service.js.map