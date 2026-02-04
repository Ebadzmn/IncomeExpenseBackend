"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const chart_controller_1 = require("../app/chart/chart.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = (0, express_1.Router)();
router.get("/chart/expense", auth_middleware_1.requireAuth, chart_controller_1.getExpenseChartHandler);
exports.default = router;
//# sourceMappingURL=chart.routes.js.map