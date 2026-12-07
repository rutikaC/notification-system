import { eventSchema } from "../validators/eventValidator.js";

// Valid object
const validEvent = {
  eventId: "evt_123",
  eventType: "user.created",
  userId: "user_1",
  payload: {
    email: "test@example.com"
  }
};

// Invalid object
const invalidEvent = {
  eventId: "",
  eventType: "",
  userId: ""
};

console.log("Valid Event:");
console.log(eventSchema.safeParse(validEvent));

console.log("\nInvalid Event:");
console.log(eventSchema.safeParse(invalidEvent));
