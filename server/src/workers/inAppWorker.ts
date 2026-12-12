import { Job, Worker } from "bullmq";
import { redisWorkerConnection } from "../config/redis.js";
import {io} from "../config/socket.js";
import { createNotification,updateNotificationStatus } from "../services/notificationService.js";
import { getEventById } from "../services/eventService.js";


export const inAppWorker = new Worker(
    "in-app-queue",
    async(job: Job) => {
        try {
            const {eventId} = job.data;

            const event = await getEventById(eventId);

            if(!event) {
                throw new Error(`Event ${eventId} not found`);
            }

            const message = `New ${event.event_type} event received for user
            ${event.user_id}`;

            const result = await createNotification(
                event.id,
                event.user_id,
                "in_app",
                message
            );

            const notificationId = result.notification.id;

            if(result.notification.status === "sent"){
                console.log("Notification already sent. Skipping...");
                return {
                    success: true,
                    skipped: true
                }
            }
            const userId = event.user_id;
            const roomName = `user_${userId}`;

            io.to(roomName).emit("new-notification", {
                notificationId,
                message,
            });
            
            await updateNotificationStatus(
                notificationId,
                "sent"
            );

            console.log(
                `In-app notification sent to room ${roomName}`
            );

            return {
                success: true,
            }
        } catch (error) {

            console.log("Failed to send in-app notification");
            throw error;
        }
    },
    {
        connection: redisWorkerConnection
    }
);

inAppWorker.on("completed", (job) => {
    console.log(`Job ${job.id} completed!`);
})

inAppWorker.on("failed", (job, error) => {
    console.log(`Job ${job?.id} failed:`, error.message);
} );


inAppWorker.on("ready", () => {
    console.log("In-App Worker is ready and waiting for jobs!");
});



