import { Request, Response } from "express";
import { createEvent } from "../services/eventService.js";
import { emailQueue } from "../queues/emailQueue.js";

export const handleCreateEvent = async(
    req: Request,
    res: Response
) => {
    try {
        const {eventId, eventType, userId, payload} = req.body;

        const applicationId = "7ac102c8-3680-4bc3-a763-6934822dab24";

        const result = await createEvent({
            applicationId,
            eventId,
            eventType,
            userId,
            payload
        });

        if(result.inserted){
            await emailQueue.add("process-event", {
                eventId: result.event.id
            });

            return res.status(202)
            .json({
                success: true,
                data: result
            })
        }else{
        return res.status(200)
        .json({
            success: true,
            data: result
        })
    }
    } catch (error) {
        console.log("handleCreateEvent controller error:", error);
        return res.status(500)
        .json({
            success: false,
            message: "Internal Server Error"
        })
    }
};