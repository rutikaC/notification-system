import { pool } from "../config/db.js";

export const createNotification = async (
  eventRecordId: string,
  userId: string,
  channel: string,
  message: string
) => {
  const client = await pool.connect();

  try {
    const result = await client.query(
      `
      INSERT INTO notifications (
        event_record_id,
        user_id,
        channel,
        message
      )
      VALUES ($1, $2, $3, $4)
      RETURNING *;
      `,
      [
        eventRecordId,
        userId,
        channel,
        message
      ]
    );

    return result.rows[0];
  } finally {
    client.release();
  }
};