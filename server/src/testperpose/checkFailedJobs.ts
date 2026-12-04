import { emailQueue } from "../queues/emailQueue.js";


const failedJobs = await emailQueue.getFailed();

console.log(
    failedJobs.map((job) => ({
        id: job.id,
        attemptsMade: job.attemptsMade,
        failedReason: job.failedReason
    }))
);

await emailQueue.close();