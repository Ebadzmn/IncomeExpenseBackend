"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectDB = connectDB;
const mongoose_1 = __importDefault(require("mongoose"));
async function connectDB(uri) {
    if (!uri) {
        throw new Error("MONGO_URI is missing");
    }
    await mongoose_1.default.connect(uri);
}
//# sourceMappingURL=connection.js.map