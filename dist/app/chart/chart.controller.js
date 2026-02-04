"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getExpenseChartHandler = getExpenseChartHandler;
const chart_service_1 = require("./chart.service");
const AppError_1 = require("../../errors/AppError");
async function getExpenseChartHandler(req, res, next) {
    try {
        if (!req.user) {
            throw new AppError_1.AppError(401, "Unauthorized");
        }
        const data = await (0, chart_service_1.getExpenseChart)(req.user.id);
        return res.status(200).json({
            status: "success",
            data,
        });
    }
    catch (error) {
        next(error);
    }
}
//# sourceMappingURL=chart.controller.js.map