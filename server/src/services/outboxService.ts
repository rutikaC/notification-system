import { pool } from "../config/db.js";

export const getPendingOutboxEvents = async() => {
    try {
        const result = await pool.query(
            `
            SELECT 
            outbox_events.id AS outbox_id,
            outbox_events.event_record_id,
            events.event_type,
            events.user_id,
            events.payload
            FROM outbox_events
            JOIN events
            ON outbox_events.event_record_id = events.id
            WHERE outbox_events.status = 'pending'
            `
        )

        return result.rows;
    } catch (error) {
        console.log("error in get pending outbox events ", error);
        throw error;
    }
}