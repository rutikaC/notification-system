import { Queue } from "bullmq";
import { redisProducerConnection } from "../config/redis.js";

export const emailQueue = new Queue("email-queue", {
    connection: redisProducerConnection
});