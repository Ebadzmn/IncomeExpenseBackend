"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireAuth = requireAuth;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const dotenv_1 = __importDefault(require("dotenv"));
const AppError_1 = require("../errors/AppError");
dotenv_1.default.config();
const JWT_SECRET = process.env.JWT_SECRET || "";
function requireAuth(req, res, next) {
    try {
        if (!JWT_SECRET) {
            throw new AppError_1.AppError(500, "JWT_SECRET env e set kora nei");
        }
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            throw new AppError_1.AppError(401, "Authorization header missing ba invalid");
        }
        const token = authHeader.slice("Bearer ".length).trim();
        if (!token) {
            throw new AppError_1.AppError(401, "Token missing");
        }
        const decoded = jsonwebtoken_1.default.verify(token, JWT_SECRET);
        const id = decoded.sub;
        const email = decoded.email;
        if (typeof id !== "string" || typeof email !== "string") {
            throw new AppError_1.AppError(401, "Token payload invalid");
        }
        req.user = {
            id,
            email,
        };
        next();
    }
    catch (error) {
        if (error instanceof AppError_1.AppError) {
            return next(error);
        }
        return next(new AppError_1.AppError(401, "Token verify korte problem hocche"));
    }
}
//# sourceMappingURL=auth.middleware.js.map