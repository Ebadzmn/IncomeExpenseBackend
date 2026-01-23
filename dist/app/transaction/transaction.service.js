"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createTransaction = createTransaction;
exports.getTransactions = getTransactions;
const mongoose_1 = require("mongoose");
const transaction_model_1 = require("../../DB/transaction.model");
function createTransaction(input) {
    return transaction_model_1.TransactionModel.create({
        userId: new mongoose_1.Types.ObjectId(input.userId),
        name: input.name,
        categoryId: new mongoose_1.Types.ObjectId(input.categoryId),
        type: input.type,
        price: input.price,
        date: new Date(),
    }).then((doc) => ({
        id: doc.id,
        name: doc.name,
        categoryId: doc.categoryId.toString(),
        type: doc.type,
        price: doc.price,
        date: doc.date.toISOString(),
    }));
}
function getTransactions(userId) {
    return transaction_model_1.TransactionModel.aggregate([
        {
            $match: {
                userId: new mongoose_1.Types.ObjectId(userId),
            },
        },
        {
            $lookup: {
                from: "categories",
                localField: "categoryId",
                foreignField: "_id",
                as: "category",
            },
        },
        {
            $unwind: {
                path: "$category",
                preserveNullAndEmptyArrays: true,
            },
        },
        {
            $project: {
                _id: 1,
                name: 1,
                type: 1,
                price: 1,
                date: 1,
                categoryId: "$category._id",
                categoryName: "$category.name",
            },
        },
    ]).then((rows) => rows.map((row) => ({
        id: row._id.toString(),
        name: row.name,
        categoryId: row.categoryId ? String(row.categoryId) : "",
        type: row.type,
        price: row.price,
        date: new Date(row.date).toISOString(),
        categoryName: row.categoryName,
    })));
}
//# sourceMappingURL=transaction.service.js.map