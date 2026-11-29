import "dotenv/config";
import app from "./app.js";
import { connectDB } from "./config/db.js";
import { startDocumentWorker } from "./services/documentWorker.js";
const port = process.env.PORT || 5000;
connectDB().then(() => {
  app.listen(port, () => console.log(`API running on port ${port}`));
  if (process.env.ENABLE_IN_PROCESS_WORKER === "true") {
    startDocumentWorker();
  }
}).catch(err => { console.error("Database connection failed", err); process.exit(1); });
