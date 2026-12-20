import { Job, Worker } from "bullmq";
import { redisWorkerConnection } from "../config/redis.js";
import { getEventById } from "../services/eventService.js";
import { createNotification } from "../services/notificationService.js";
import { getUserById } from "../services/userService.js";
import { sendSMS } from "../services/smsService.js";
import { updateNotificationStatus } from "../services/notificationService.js";



const smsWorker = new Worker(
  "sms-queue",
  async (job: Job) => {
    const { eventId } = job.data;

    console.log("Event ID:", eventId);

    const event = await getEventById(eventId);

    if (!event) {
      throw new Error(`Event ${eventId} not found`);
    }

    const user = await getUserById(event.user_id);

    if(!user || !user.phone){
      throw new Error(
        `Phone number not found for user ${event.user_id}`
      );
    }



    const message = `New ${event.event_type} event received for user ${event.user_id}`;

   
    const result = await createNotification(
      event.id,
      event.user_id,
      "sms",
      message
    );

     if (result.notification.status === "sent") {
      console.log("SMS already sent. Skipping...");

      return {
        success: true,
        skipped: true,
      };
    }

    const smsResult = await sendSMS(user.phone, message);

    console.log("Sms accepted by Twilio:", smsResult.sid);

    await updateNotificationStatus(
      result.notification.id,
      "sent"
    );

    console.log('SMS notification status updated to sent');
 

    return {
      success: true,
      notificationId: result.notification.id ?? null,
      created: result.created
    };
  },
  {
    connection: redisWorkerConnection,
  }
);

smsWorker.on("completed", (job: Job) => {
  console.log(`Job ${job.id} completed!`);
});

smsWorker.on("failed", (job: Job | undefined, error: Error) => {
  console.log(`Job ${job?.id} failed:`, error.message);
});

export default smsWorker;
