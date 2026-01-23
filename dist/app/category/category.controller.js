"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createCategoryHandler = createCategoryHandler;
exports.getCategoriesHandler = getCategoriesHandler;
const category_service_1 = require("./category.service");
const AppError_1 = require("../../errors/AppError");
async function createCategoryHandler(req, res, next) {
    try {
        const { name } = req.body;
        if (!name) {
            throw new AppError_1.AppError(400, "name body te dorkar");
        }
        if (!req.user) {
            throw new AppError_1.AppError(401, "Unauthorized");
        }
        const category = await (0, category_service_1.createCategory)({
            userId: req.user.id,
            name,
        });
        return res.status(201).json({
            success: true,
            data: category,
        });
    }
    catch (error) {
        next(error);
    }
}
async function getCategoriesHandler(req, res, next) {
    try {
        if (!req.user) {
            throw new AppError_1.AppError(401, "Unauthorized");
        }
        const categories = await (0, category_service_1.getCategories)(req.user.id);
        return res.status(200).json({
            success: true,
            data: categories,
        });
    }
    catch (error) {
        next(error);
    }
}
//# sourceMappingURL=category.controller.js.map