
import { emailQueue } from "../queues/emailQueue.js";
import { redisProducerConnection } from "../config/redis.js";

const addEmailJob = async () => {
    try {
        const job = await emailQueue.add(
            "send-email",
            {
                to: "demo@example.com",
                subject: "Order Shipped",
                body: "Your order has been shipped!"
            },
            {
                attempts: 4,
                backoff: {
                    type: "exponential",
                    delay: 2000
                }
            }
        );

        console.log("Email job added:", job.id);

        const counts = await emailQueue.getJobCounts();

        console.log("Job counts:", counts);

    } catch (error) {
        console.error("Error adding email job:", error);
    } finally {
        await emailQueue.close();
        await redisProducerConnection.quit();
    }
};

addEmailJob();


// failuer test

// const addEmailJob = async () => {
//     try {
//         const job = await emailQueue.add(
//     "send-email",
//     {
//         to: "demo@example.com",
//         subject: "Retry Test",
//         body: "Testing BullMQ retries"
//     },
//     {
//         attempts: 4,
//         backoff: {
//             type: "exponential",
//             delay: 2000
//         },
//         removeOnComplete: false,
//         removeOnFail: false
//     }
// );

//         console.log("Email job added:", job.id);

//         const counts = await emailQueue.getJobCounts();

//         console.log("Job counts:", counts);

//     } catch (error) {
//         console.error("Error adding email job:", error);
//     } finally {
//         await emailQueue.close();
//         await redisConnection.quit();
//     }
// };

// addEmailJob();



