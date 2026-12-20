import { Job, Worker } from "bullmq";
import { redisWorkerConnection } from "../config/redis.js";
import { getEventById } from "../services/eventService.js";
import { createNotification } from "../services/notificationService.js";
import { getDeviceTokens } from "../services/deviceTokenService.js";
import { sendPushNotification } from "../services/pushService.js";
import { updateNotificationStatus } from "../services/notificationService.js";

export const pushWorker = new Worker(
  "push-queue",
  async (job: Job) => {
    const { eventId } = job.data;

    console.log("Event ID:", eventId);

    const event = await getEventById(eventId);

    if (!event) {
      throw new Error(`Event ${eventId} not found`);
    }

    const deviceTokens = await getDeviceTokens(event.user_id);
    console.log("Registered device tokens: ", deviceTokens.length);

    if (!deviceTokens || deviceTokens.length === 0) {
      console.log("No registered devices found.");
      return;
    }

    const message = `New ${event.event_type} event received for user ${event.user_id}`;

  

    const result = await createNotification(
      event.id,
      event.user_id,
      "push",
      message,
    );

    if (result.notification.status === "sent") {
      console.log("Push notification already sent. Skipping...");
      return {
        success: true,
        skipped: true,
      };
    }

     for (const device of deviceTokens) {
      await sendPushNotification(device.token, "New Notification", message);
    }

    await updateNotificationStatus(result.notification.id, "sent");

    if (result.created) {
      console.log("push notification created:", result.notification.id);
    } else {
      console.log("Push notification sent:", result.notification.id);
    }

    return {
      success: true,
      notification: result.notification.id ?? null,
      created: result.created,
    };
  },
  {
    connection: redisWorkerConnection,
  },
);

pushWorker.on("completed", (job: Job) => {
  console.log(`Push job ${job.id} completed!`);
});

pushWorker.on("failed", (job: Job | undefined, error: Error) => {
  console.log(`Push job ${job?.id} failed:`, error.message);
});

export default pushWorker;
