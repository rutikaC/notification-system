import { Queue } from "bullmq";
import { redisProducerConnection } from "../config/redis.js";

export const emailQueue = new Queue("email-queue", {
    connection: redisProducerConnection,
    defaultJobOptions: {
        attempts: 3,
        backoff:{
            type: "exponential",
            delay: 2000
        },
        removeOnComplete: false,
        removeOnFail: false
    }
});