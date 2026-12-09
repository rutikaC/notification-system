
import { Job, Worker } from "bullmq";
import { redisWorkerConnection } from "../config/redis.js";
import { getEventById } from "../services/eventService.js";
import { createNotification } from "../services/notificationService.js";

export const pushWorker = new Worker(
  "push-queue",
  async (job: Job) => {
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
      "push",
      message
    );

    if(result.created){
        console.log("push notification created:", result.notification.id);
    } else {
        console.log("Duplicate push notificaiton are skipped.")
    }

    

    return {
      success: true,
      notification: result.notification.id ?? null,
      created: result.created
    };
  },
  {
    connection: redisWorkerConnection,
  }
);

pushWorker.on("completed", (job: Job) => {
  console.log(`Push job ${job.id} completed!`);
});

pushWorker.on("failed", (job: Job | undefined, error: Error) => {
  console.log(`Push job ${job?.id} failed:`, error.message);
});

export default pushWorker;
