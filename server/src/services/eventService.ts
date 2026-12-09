
import { pool } from "../config/db.js";

type CreateEventInput = {
    applicationId: string;
    eventId: string;
    eventType: string;
    userId: string;
    payload?: Record<string, unknown>;
};

export const createEvent = async ({
    applicationId,
    eventId,
    eventType,
    userId,
    payload
}: CreateEventInput) => {


    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        const result = await client.query(
            `
            INSERT INTO events (
                application_id,
                event_id,
                event_type,
                user_id,
                payload
            )
            VALUES ($1, $2, $3, $4, $5)
            ON CONFLICT (application_id, event_id) DO NOTHING
            RETURNING id;
            `,
            [applicationId, eventId, eventType, userId, payload]
        );

        if(result.rows.length === 0){
            await client.query("COMMIT");

            return {
                inserted: false,
                event: null
            };
        }

        await client.query(
            `
            INSERT INTO outbox_events (event_record_id)
            VALUES ($1);
            `,
            [result.rows[0].id]
        )

        await client.query("COMMIT");

        return {
            inserted: true,
            event: result.rows[0]
        };
        
    } catch (error) {
        await client.query("ROLLBACK");

        console.log("Error creating event:", error);
        throw error;

    } finally {
       
        client.release();
    }
};



export const getEventById = async(eventId:string) => {
    try {
        const result = await pool.query(
            `
            SELECT * FROM events
            WHERE id = $1
            `,
            [eventId]
        )

        return result.rows[0] || null;
    } catch (error) {
        console.log("get event by id error", error);
        throw error;
    }
}