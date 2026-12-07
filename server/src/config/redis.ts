
import { Redis } from "ioredis";

// for dispatcher
export const redisProducerConnection = new Redis({
    host: "127.0.0.1",
    port: 6379,
    maxRetriesPerRequest: 1,

    retryStrategy(times) {
        if (times > 3) {
            return null;
        }

        return 1000;
    }
});


// for workers

export const  redisWorkerConnection = new Redis({
    host:"127.0.0.2",
    port: 6379,
    maxRetriesPerRequest: null
})