"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// @ts-ignore
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
// @ts-ignore
const morgan_1 = __importDefault(require("morgan"));
const post_routes_1 = __importDefault(require("./routes/post.routes"));
const category_routes_1 = __importDefault(require("./routes/category.routes"));
const transaction_routes_1 = __importDefault(require("./routes/transaction.routes"));
const budget_routes_1 = __importDefault(require("./routes/budget.routes"));
const chart_routes_1 = __importDefault(require("./routes/chart.routes"));
const auth_routes_1 = __importDefault(require("./routes/auth.routes"));
const AppError_1 = require("./errors/AppError");
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
app.use((0, morgan_1.default)("dev"));
app.use("/api/v1", post_routes_1.default);
app.use("/api/v1", category_routes_1.default);
app.use("/api/v1", transaction_routes_1.default);
app.use("/api/v1", budget_routes_1.default);
app.use("/api/v1", chart_routes_1.default);
app.use("/api/v1", auth_routes_1.default);
app.get("/health", (_req, res) => {
    res.status(200).json({ status: "ok" });
});
app.use((err, _req, res, _next) => {
    if (err instanceof AppError_1.AppError) {
        return res.status(err.statusCode).json({
            success: false,
            message: err.message,
        });
    }
    return res.status(500).json({
        success: false,
        message: "Internal server error",
    });
});
exports.default = app;
//# sourceMappingURL=app.js.map