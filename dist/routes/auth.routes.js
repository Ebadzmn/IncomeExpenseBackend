"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_controller_1 = require("../app/auth/auth.controller");
const router = (0, express_1.Router)();
router.post("/auth/signup", auth_controller_1.signupHandler);
router.post("/auth/login", auth_controller_1.loginHandler);
exports.default = router;
//# sourceMappingURL=auth.routes.js.map