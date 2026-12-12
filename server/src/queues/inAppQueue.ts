import { Queue } from "bullmq";
import { redisProducerConnection } from "../config/redis.js";

export const inAppQueue = new Queue("in-app-queue",{
    connection: redisProducerConnection,
    defaultJobOptions:{
        attempts: 3,
        backoff: {
            type: "exponential",
            delay: 2000
        }
    }
})