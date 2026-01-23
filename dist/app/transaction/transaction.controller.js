"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createTransactionHandler = createTransactionHandler;
exports.getTransactionsHandler = getTransactionsHandler;
const mongoose_1 = require("mongoose");
const transaction_service_1 = require("./transaction.service");
const AppError_1 = require("../../errors/AppError");
const category_model_1 = require("../../DB/category.model");
async function createTransactionHandler(req, res, next) {
    try {
        const { name, categoryId, type, price } = req.body;
        if (!name || !categoryId || !type || price === undefined) {
            throw new AppError_1.AppError(400, "name, categoryId, type, price sob body te dorkar");
        }
        const normalizedType = type.toLowerCase();
        if (normalizedType !== "income" && normalizedType !== "expense") {
            throw new AppError_1.AppError(400, "type sudhu 'income' ba 'expense' hote parbe");
        }
        if (!mongoose_1.Types.ObjectId.isValid(categoryId)) {
            throw new AppError_1.AppError(400, "categoryId valid ObjectId na");
        }
        const categoryExists = await category_model_1.CategoryModel.exists({
            _id: new mongoose_1.Types.ObjectId(categoryId),
        });
        if (!categoryExists) {
            throw new AppError_1.AppError(400, "categoryId diye kono category paoa jai nai");
        }
        if (typeof price !== "number" || Number.isNaN(price)) {
            throw new AppError_1.AppError(400, "price number hote hobe");
        }
        if (!req.user) {
            throw new AppError_1.AppError(401, "Unauthorized");
        }
        const transaction = await (0, transaction_service_1.createTransaction)({
            userId: req.user.id,
            name,
            categoryId,
            type: normalizedType,
            price,
        });
        return res.status(201).json({
            success: true,
            data: transaction,
        });
    }
    catch (error) {
        next(error);
    }
}
async function getTransactionsHandler(req, res, next) {
    try {
        if (!req.user) {
            throw new AppError_1.AppError(401, "Unauthorized");
        }
        const transactions = await (0, transaction_service_1.getTransactions)(req.user.id);
        const totalIncome = transactions
            .filter((tx) => tx.type === "income")
            .reduce((sum, tx) => sum + tx.price, 0);
        const totalExpense = transactions
            .filter((tx) => tx.type === "expense")
            .reduce((sum, tx) => sum + tx.price, 0);
        const totalBalance = totalIncome - totalExpense;
        return res.status(200).json({
            success: true,
            data: transactions,
            totalIncome,
            totalExpense,
            totalBalance,
        });
    }
    catch (error) {
        next(error);
    }
}
//# sourceMappingURL=transaction.controller.js.map