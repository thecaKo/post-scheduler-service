import { Worker } from "bullmq";
import IORedis from "ioredis";
import { connection } from "./post-queue";

const worker = new Worker(
  "post-publication",
  async (job) => {
    const { post } = job.data;
    console.log(`Publicando post ${post.id} com conteúdo: ${post.content}`);
  },
  { connection },
);

worker.on("completed", (job) => {
  console.log(`Job ${job.id} concluído!`);
});

worker.on("failed", (job, err) => {
  console.error(` Job ${job?.id} falhou:`, err);
});
