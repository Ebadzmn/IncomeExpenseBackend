"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_1 = __importDefault(require("http"));
const dotenv_1 = __importDefault(require("dotenv"));
const app_1 = __importDefault(require("./app"));
const connection_1 = require("./DB/connection");
dotenv_1.default.config();
const PORT = process.env.PORT || "5006";
const HOST = process.env.HOST || "0.0.0.0";
const MONGO_URI = process.env.MONGO_URI || "";
async function startServer() {
    try {
        await (0, connection_1.connectDB)(MONGO_URI);
        const server = http_1.default.createServer(app_1.default);
        server.listen(Number(PORT), HOST, () => {
            console.log(`Server running at http://${HOST}:${PORT}`);
        });
    }
    catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
}
startServer();
//# sourceMappingURL=server.js.map