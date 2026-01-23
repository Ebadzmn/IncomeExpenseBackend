"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.signupHandler = signupHandler;
exports.loginHandler = loginHandler;
const auth_service_1 = require("./auth.service");
const AppError_1 = require("../../errors/AppError");
async function signupHandler(req, res, next) {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            throw new AppError_1.AppError(400, "name, email, password sob body te dorkar");
        }
        try {
            const result = await (0, auth_service_1.signup)({
                name,
                email,
                password,
            });
            return res.status(201).json({
                success: true,
                data: result.user,
                token: result.token,
            });
        }
        catch (error) {
            if (error instanceof Error) {
                if (error.message === "EMAIL_TAKEN") {
                    throw new AppError_1.AppError(400, "ei email diye user age thekei ache");
                }
                if (error.message === "JWT_SECRET_MISSING") {
                    throw new AppError_1.AppError(500, "JWT_SECRET env e set kora nei");
                }
            }
            throw error;
        }
    }
    catch (error) {
        next(error);
    }
}
async function loginHandler(req, res, next) {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            throw new AppError_1.AppError(400, "email, password sob body te dorkar");
        }
        try {
            const result = await (0, auth_service_1.login)({
                email,
                password,
            });
            return res.status(200).json({
                success: true,
                data: result.user,
                token: result.token,
            });
        }
        catch (error) {
            if (error instanceof Error) {
                if (error.message === "INVALID_CREDENTIALS") {
                    throw new AppError_1.AppError(401, "email ba password thik na");
                }
                if (error.message === "JWT_SECRET_MISSING") {
                    throw new AppError_1.AppError(500, "JWT_SECRET env e set kora nei");
                }
            }
            throw error;
        }
    }
    catch (error) {
        next(error);
    }
}
//# sourceMappingURL=auth.controller.js.map