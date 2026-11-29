import { Worker } from "bullmq";
import { redisConnection } from "./documentQueue.js";
import { ingestDocument } from "./documentIngestion.js";

/** Start the BullMQ worker that processes queued knowledge-base documents. */
export function startDocumentWorker() {
  const worker = new Worker("talentdesk-document-ingestion", async job => {
    console.log(`Processing document ${job.data.documentId}`);
    await ingestDocument(job.data.documentId);
    console.log(`Finished document ${job.data.documentId}`);
  }, {
    connection: redisConnection(),
    concurrency: 2
  });

  worker.on("failed", (job, error) => console.error(`Document job ${job?.id} failed:`, error.message));
  worker.on("error", error => console.error("Worker error:", error));
  console.log("TalentDesk document worker is running");
  return worker;
}
