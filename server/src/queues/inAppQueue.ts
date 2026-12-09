import { Queue } from "bullmq";
import { redisProducerConnection } from "../config/redis.js";

export const inAppQueue = new Queue("inapp-queue",{
    connection: redisProducerConnection
})