import { Queue } from "bullmq";

export function redisConnection() {
  if (process.env.REDIS_URL) {
    return {
      url: process.env.REDIS_URL,
      maxRetriesPerRequest: null,
      tls: process.env.REDIS_URL.startsWith("rediss://") ? { rejectUnauthorized: false } : undefined
    };
  }
  return {
    host: process.env.REDIS_HOST || "localhost",
    port: Number(process.env.REDIS_PORT || 6379),
    maxRetriesPerRequest: null
  };
}

export const documentQueue = new Queue("talentdesk-document-ingestion", { connection: redisConnection() });
export async function enqueueDocument(documentId) {
  return documentQueue.add("ingest-document", { documentId }, {
    attempts: 2,
    backoff: { type: "exponential", delay: 3000 },
    removeOnComplete: 100,
    removeOnFail: 200
  });
}
