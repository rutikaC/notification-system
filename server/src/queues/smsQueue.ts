import { Queue } from "bullmq";
import { redisProducerConnection } from "../config/redis.js";


export const smsQueue= new Queue("sms-queue", {
    connection: redisProducerConnection
});
