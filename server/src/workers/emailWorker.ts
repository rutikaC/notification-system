import { Worker } from "bullmq";
import { redisWorkerConnection } from "../config/redis.js";
import { getEventById } from "../services/eventService.js";
import { createNotification } from "../services/notificationService.js";
import { getEnabledChannels } from "../services/preferencesService.js";

const emailWorker = new Worker(
  "email-queue",
  async (job) => {
    const { eventId } = job.data;

    console.log("Event ID:", eventId);

    const event = await getEventById(eventId);

    if (!event) {
      throw new Error(`Event ${eventId} not found`);
    }

    const channels = await getEnabledChannels({userId: event.user_id});
    console.log("Enabled channels:", channels);

    const message = `New ${event.event_type} event received for user ${event.user_id}`;

    if(channels.length === 0) {
      console.log("No notification channels enabled for this user.")
    }

    for (const channel of channels) {
    const notification = await createNotification(
        event.id,
        event.user_id,
        channel,
        message
    );

    console.log("Notification created:", notification.id);
}


    console.log("Event received successfully!");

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

