import { emailQueue } from "../queues/emailQueue.js";
import { getPendingOutboxEvents } from "./outboxService.js"
import { pool } from "../config/db.js";


export const dispatchPendingEvents = async() => {
    try {
        const events = await getPendingOutboxEvents();
        let dispatchedCount = 0;


        for(const event of events){
            try {
                await emailQueue.add(
                    "process-event",
                    {
                        eventId: event.event_record_id
                    },
                    {
                        jobId: event.outbox_id
                    }
                );
    
                await pool.query(
                    `
                    UPDATE outbox_events
                    SET
                    status = 'published',
                    published_at = NOW(),
                    last_error = NULL
                    WHERE id = $1
                    `,
                    [event.outbox_id]
                );

               dispatchedCount++;

            } catch (error) {
                 await pool.query(
                    `
                    UPDATE outbox_events
                    SET 
                       attempts = attempts + 1,
                       last_error = $1
                    WHERE id = $2;
                    `,
                    [
                        error instanceof Error
                        ? error.message
                        : String(error),
                        event.outbox_id
                    ]
                 );
            }
        }

        return {
    success: true,
    dispatchedCount: dispatchedCount
};
        
    } catch (error) {
        console.log("Error dispatching pending events:", error);
        throw error;
    }
}