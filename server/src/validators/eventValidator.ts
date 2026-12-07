import { z } from "zod";

export const eventSchema = z.object({
    eventId: z.string().min(1, "eventId is required"),
    eventType: z.string().min(1, "eventType is required"),
    userId: z.string().min(1, "userId is required"),
    payload: z.record(z.string(), z.any()).optional()
});