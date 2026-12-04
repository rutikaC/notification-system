import { Worker } from "bullmq";
import { redisConnection } from "../config/redis.js";


// const emailWorker  = new Worker(
//     "email-queue",
//     async(job) => {
//         console.log("Processing email job...");

//         const{to, subject, body} = job.data;

//         console.log("To", to);
//         console.log("Subject", subject);
//         console.log("Body", body);
//         console.log("Email job processed successfully!");
//     },
//     {
//         connection: redisConnection
//     }
// );

// emailWorker.on("completed", (job) => {
//     console.log(`Job ${job.id} completed!`);
// });

// emailWorker.on("failed", (job, error) => {
//     console.log(`Job ${job?.id} failed:`, error.message);
// });


const emailWorker = new Worker(
    "email-queue",
    async(job) => {
        console.log(`Processing job ${job.id}`);

        const attempt = job.attemptsMade + 1;
        console.log(`Attempt number: ${attempt}`);

        if(attempt < 3){
            throw new Error("Email provider temporarily unavailable");
        }

        console.log("Email sent successfully");
        return {success: true};
    },
    {
        connection: redisConnection
    }
);


emailWorker.on("completed", (job) => {
    console.log(`Job ${job.id} completed!`);
});

emailWorker.on("failed", (job, error) => {
    console.log(`Job ${job?.id} failed:`, error.message);
});
