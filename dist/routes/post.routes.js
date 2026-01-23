"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const post_controller_1 = require("../app/post/post.controller");
const router = (0, express_1.Router)();
router.post("/posts", post_controller_1.createPostHandler);
router.get("/posts", post_controller_1.getPostsHandler);
exports.default = router;
//# sourceMappingURL=post.routes.js.map