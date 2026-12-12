
import { Worker } from "bullmq";
import { redisWorkerConnection } from "../config/redis.js";
import { getEventById } from "../services/eventService.js";
import {
  createNotification,
  updateNotificationStatus
} from "../services/notificationService.js";
import { getUserById } from "../services/userService.js";
import { sendEmail } from "../services/emailService.js";



console.log("Email worker file loaded!");
const emailWorker = new Worker(
  "email-queue",
  async (job) => {
    
    console.log("Email worker started");

    const { eventId } = job.data;

    const event = await getEventById(eventId);

    if (!event) {
      throw new Error(`Event ${eventId} not found`);
    }

    const user = await getUserById(event.user_id);

    if (!user) {
      throw new Error(`User ${event.user_id} not found`);
    }

    const message = `New ${event.event_type} event received for user ${event.user_id}`;

    const result = await createNotification(
      event.id,
      event.user_id,
      "email",
      message
    );

    const notification = result.notification;

    if (!notification) {
      throw new Error("Notification record not found");
    }

    const notificationId = notification.id;

   
    if (notification.status === "sent") {
      console.log("Email already sent. Skipping.");

      return { success: true, skipped: true };
    }

  

    try {
      await sendEmail(
        user.email,
        `New ${event.event_type}`,
        event.event_type,
        event.user_id
      );

      await updateNotificationStatus(
        notificationId,
        "sent"
      );

      console.log("Email sent successfully!");

    } catch (error) {
      await updateNotificationStatus(
        notificationId,
        "failed"
      );

      console.log("Email sending failed");

      throw error;
    }

    return { success: true };
  },
  {
    connection: redisWorkerConnection,
  }
);

emailWorker.on("ready", () => {
  console.log("Email Worker is ready and waiting for jobs!");
});

emailWorker.on("completed", (job) => {
  console.log(`Job ${job.id} completed!`);
});

emailWorker.on("failed", (job, error) => {
  console.log(`Job ${job?.id} failed:`, error.message);
});
