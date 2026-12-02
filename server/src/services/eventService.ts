import {pool} from "../config/db.js";

type CreateEventInput = {
    applicationId: string;
    eventId: string;
    eventType: string;
    userId: string;
    payload?: Record<string, unknown>;
}

export const createEvent = async({
    applicationId,
    eventId,
    eventType,
    userId,
    payload
}:CreateEventInput) => {
    try {
        const result = await pool.query(`
        INSERT INTO events(
        application_id,
        event_id,
        event_type,
        user_id,
        payload
        )
        VALUES($1, $2, $3, $4, $5)
        ON CONFLICT (application_id, event_id) DO NOTHING
        RETURNING id;
        `,
        [applicationId, eventId, eventType, userId, payload]
        );

        const inserted = result.rows.length> 0;

        return {
            inserted,
            event: inserted ? result.rows[0] : null
        }

    } catch (error) {
        console.log("Error createing event:", error);
        throw error;
    }
}