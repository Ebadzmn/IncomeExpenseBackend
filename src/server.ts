import http from "http";
import dotenv from "dotenv";
import app from "./app";
import { connectDB } from "./DB/connection";

dotenv.config();

const PORT = process.env.PORT || "5006";
const HOST = process.env.HOST || "0.0.0.0";
const MONGO_URI = process.env.MONGO_URI || "";

async function startServer() {
  try {
    await connectDB(MONGO_URI);

    const server = http.createServer(app);

    server.listen(Number(PORT), HOST, () => {
      console.log(`Server running at http://${HOST}:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

startServer();
