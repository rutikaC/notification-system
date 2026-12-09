import { Queue } from "bullmq";
import { redisProducerConnection } from "../config/redis.js";


export const pushQueue= new Queue("push-queue", {
    connection: redisProducerConnection
});
