import { Worker } from "bullmq";
import { redisWorkerConnection } from "../config/redis.js";
import { getEventById } from "../services/eventService.js";
import { createNotification } from "../services/notificationService.js";
import { getUserById } from "../services/userService.js";
import { error } from "node:console";

const emailWorker = new Worker(
  "email-queue",
  async (job) => {
     console.log("Email worker started");
    const { eventId } = job.data;

    console.log("Event ID:", eventId);

    const event = await getEventById(eventId);

    if (!event) {
      throw new Error(`Event ${eventId} not found`);
    }

   const user = await getUserById(event.user_id);
   if(!user){
    throw new Error(`User with this ${event.user_id} not found!!`);
   }
   console.log("Recipient email:", user.email);

    const message = `New ${event.event_type} event received for user ${event.user_id}`;

const result = await createNotification(
    event.id,
    event.user_id,
    "email",
    message
);

if (result.created) {
  const notificationId = result.notification.id;

    console.log("Email notification created:", notificationId);
} else {
    console.log("Duplicate email notification skipped.");
}
  


    console.log("Event notification processed successfully!");

    return {
      success: true,
      
    };
  },
  {
    connection: redisWorkerConnection,
  },
);

console.log("Email Worker started...");

emailWorker.on("ready", () => {
  console.log("Email Worker connected to Redis!");
});

emailWorker.on("error", (error) => {
  console.log("Email Worker error:", error.message);
});

emailWorker.on("completed", (job) => {
    
  console.log(`Job ${job.id} completed!`);
});

emailWorker.on("failed", (job, error) => {
  console.log(`Job ${job?.id} failed:`, error.message);
});

