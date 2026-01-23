"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const category_controller_1 = require("../app/category/category.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = (0, express_1.Router)();
router.post("/categories", auth_middleware_1.requireAuth, category_controller_1.createCategoryHandler);
router.get("/categories", auth_middleware_1.requireAuth, category_controller_1.getCategoriesHandler);
exports.default = router;
//# sourceMappingURL=category.routes.js.map