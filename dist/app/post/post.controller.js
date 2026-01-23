"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createPostHandler = createPostHandler;
exports.getPostsHandler = getPostsHandler;
const post_service_1 = require("./post.service");
const AppError_1 = require("../../errors/AppError");
async function createPostHandler(req, res, next) {
    try {
        const { id, name, title, description } = req.body;
        if (id === undefined || !name || !title || !description) {
            throw new AppError_1.AppError(400, `id: ${id}, name: ${name}, title: ${title}, description: ${description} are required`);
        }
        const post = await (0, post_service_1.createPost)({
            id,
            name,
            title,
            description,
        });
        return res.status(201).json({
            success: true,
            data: post,
        });
    }
    catch (error) {
        next(error);
    }
}
async function getPostsHandler(_req, res, next) {
    try {
        const posts = await (0, post_service_1.getPosts)();
        return res.status(200).json({
            success: true,
            data: posts,
        });
    }
    catch (error) {
        next(error);
    }
}
//# sourceMappingURL=post.controller.js.map