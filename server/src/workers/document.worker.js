import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import { startDocumentWorker } from "../services/documentWorker.js";

await connectDB();
const worker = startDocumentWorker();

async function shutdown() {
  await worker.close();
  await mongoose.disconnect();
  process.exit(0);
}
process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
