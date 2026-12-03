import { Queue } from "bullmq";
import { redisConnection } from "../config/redis.js";

export const eamilQueue = new Queue("email-queue", {
    connection: redisConnection
});