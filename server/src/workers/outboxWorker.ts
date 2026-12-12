import { dispatchPendingEvents } from "../services/outboxDispatcher.js";



setInterval(async () => {
  try {
    await dispatchPendingEvents();
  } catch (error) {
    console.error("Error dispatching pending events:", error);
  }
}, 5000);