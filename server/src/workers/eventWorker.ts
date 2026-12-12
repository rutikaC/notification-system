
import { Worker } from "bullmq";
import { redisWorkerConnection } from "../config/redis.js";

import { emailQueue } from "../queues/emailQueue.js";
import { pushQueue } from "../queues/pushQueue.js";
import { smsQueue } from "../queues/smsQueue.js";
import { inAppQueue } from "../queues/inAppQueue.js";

import { getEventById } from "../services/eventService.js";
import { getEnabledChannels } from "../services/preferencesService.js";



console.log("Starting Event Worker...");

export const eventWorker = new Worker(
    "event-queue",
    
    async (job) => {
        console.log("Event Worker is running and waiting for jobs...");
        const { eventId } = job.data;

        console.log("Processing event:", eventId);

        const event = await getEventById(eventId);

        if (!event) {
            throw new Error(`Event ${eventId} not found`);
        }

   
        const channels = await getEnabledChannels({
            userId: event.user_id
        });

        console.log("Enabled channels:", channels);

        if (channels.length === 0) {
            console.log("No notification channels enabled.");
            return { success: true, jobsAdded: 0 };
        }

        let jobsAdded = 0;

        for (const channel of channels) {
              console.log("Processing channel:", channel);
            if (channel === "email") {
                await emailQueue.add("send-email", { eventId });
                jobsAdded++;
            } 
            else if (channel === "push") {
                await pushQueue.add("send-push", { eventId });
                jobsAdded++;
            } 
            else if (channel === "sms") {
                await smsQueue.add("send-sms", { eventId });
                jobsAdded++;
            }else if(channel === "in_app"){
                await inAppQueue.add("send-in-app", {eventId});
                jobsAdded++;
            }
        }
        console.log("DEBUG - Enabled channels:", channels);

        console.log(`${jobsAdded} notification jobs added successfully.`);

        return {
            success: true,
            jobsAdded
        };
    },
    {
        connection: redisWorkerConnection
    }
    
);

eventWorker.on("ready", () => {
    console.log("Event Worker is connected to Redis and ready!");
});

eventWorker.on("error", (error) => {
    console.log("Event Worker error:", error.message);
});

eventWorker.on("completed", (job) => {
    console.log(`Event job ${job.id} completed!`);
});

eventWorker.on("failed", (job, error) => {
    console.log(`Event job ${job?.id} failed:`, error.message);
});
