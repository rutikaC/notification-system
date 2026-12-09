import { Queue } from "bullmq";
import { redisProducerConnection } from "../config/redis.js";

export const eventQueue = new Queue("event-queue", {
    connection: redisProducerConnection
});