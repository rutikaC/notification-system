
import { Redis } from "ioredis";
import "dotenv/config";


const redisHost = process.env.REDIS_HOST || "127.0.0.1";
const redisPort = Number(process.env.REDIS_PORT) || 6379;

// for dispatcher
export const redisProducerConnection = new Redis({
    host: redisHost,
    port: redisPort,
    maxRetriesPerRequest: 1,

    retryStrategy(times) {
        if (times > 3) {
            return null;
        }

        return 1000;
    }
});

// for workers
export const redisWorkerConnection = new Redis({
    host: redisHost,
    port: redisPort,
    maxRetriesPerRequest: null
});
