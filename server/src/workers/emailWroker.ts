import { Worker } from "bullmq";
import { redisConnection } from "../config/redis.js";
import { error } from "node:console";

const emailWorker  = new Worker(
    "email-queue",
    async(job) => {
        console.log("Processing email job...");

        const{to, subject, body} = job.data;

        console.log("To", to);
        console.log("Subject", subject);
        console.log("Body", body);
        console.log("Email job processed successfully!");
    },
    {
        connection: redisConnection
    }
);

emailWorker.on("completed", (job) => {
    console.log(`Job ${job.id} completed!`);
});

emailWorker.on("failed", (job, error) => {
    console.log(`Job ${job.id} failed:`, error.message);
});
