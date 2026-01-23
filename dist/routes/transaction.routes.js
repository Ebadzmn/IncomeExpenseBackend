"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const transaction_controller_1 = require("../app/transaction/transaction.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = (0, express_1.Router)();
router.post("/transactions", auth_middleware_1.requireAuth, transaction_controller_1.createTransactionHandler);
router.get("/transactions", auth_middleware_1.requireAuth, transaction_controller_1.getTransactionsHandler);
exports.default = router;
//# sourceMappingURL=transaction.routes.js.map