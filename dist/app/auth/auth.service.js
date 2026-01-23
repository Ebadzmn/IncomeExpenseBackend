"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.signup = signup;
exports.login = login;
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const dotenv_1 = __importDefault(require("dotenv"));
const user_model_1 = require("../../DB/user.model");
dotenv_1.default.config();
const JWT_SECRET = process.env.JWT_SECRET || "";
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "7d";
function mapUser(doc) {
    return {
        id: doc.id ?? String(doc._id),
        name: doc.name,
        email: doc.email,
    };
}
async function signup(input) {
    if (!JWT_SECRET) {
        throw new Error("JWT_SECRET_MISSING");
    }
    const normalizedEmail = input.email.toLowerCase().trim();
    const existing = await user_model_1.UserModel.findOne({ email: normalizedEmail });
    if (existing) {
        throw new Error("EMAIL_TAKEN");
    }
    const hashedPassword = await bcrypt_1.default.hash(input.password, 10);
    const doc = await user_model_1.UserModel.create({
        name: input.name,
        email: normalizedEmail,
        password: hashedPassword,
    });
    const user = mapUser(doc);
    const payload = { sub: user.id, email: user.email };
    const options = { expiresIn: JWT_EXPIRES_IN };
    const token = jsonwebtoken_1.default.sign(payload, JWT_SECRET, options);
    return { user, token };
}
async function login(input) {
    if (!JWT_SECRET) {
        throw new Error("JWT_SECRET_MISSING");
    }
    const normalizedEmail = input.email.toLowerCase().trim();
    const doc = await user_model_1.UserModel.findOne({ email: normalizedEmail });
    if (!doc) {
        throw new Error("INVALID_CREDENTIALS");
    }
    const passwordMatches = await bcrypt_1.default.compare(input.password, doc.password);
    if (!passwordMatches) {
        throw new Error("INVALID_CREDENTIALS");
    }
    const user = mapUser(doc);
    const payload = { sub: user.id, email: user.email };
    const options = { expiresIn: JWT_EXPIRES_IN };
    const token = jsonwebtoken_1.default.sign(payload, JWT_SECRET, options);
    return { user, token };
}
//# sourceMappingURL=auth.service.js.map