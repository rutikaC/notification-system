import { Worker } from "bullmq";
import { redisWorkerConnection } from "../config/redis.js";
import { getEventById } from "../services/eventService.js";
import { createNotification } from "../services/notificationService.js";


const emailWorker = new Worker(
  "email-queue",
  async (job) => {
    const { eventId } = job.data;

    console.log("Event ID:", eventId);

    const event = await getEventById(eventId);

    if (!event) {
      throw new Error(`Event ${eventId} not found`);
    }

   

    const message = `New ${event.event_type} event received for user ${event.user_id}`;

const result = await createNotification(
    event.id,
    event.user_id,
    "email",
    message
);

if (result.created) {
    console.log("Email notification created:", result.notification.id);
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

emailWorker.on("completed", (job) => {
  console.log(`Job ${job.id} completed!`);
});

emailWorker.on("failed", (job, error) => {
  console.log(`Job ${job?.id} failed:`, error.message);
});

