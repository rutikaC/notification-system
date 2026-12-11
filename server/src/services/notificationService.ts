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
      ON CONFLICT (event_record_id, channel)
      DO NOTHING
      RETURNING *;
      `,
      [
        eventRecordId,
        userId,
        channel,
        message
      ]
    );

    if(result.rows.length > 0){
      return{
        created: true,
        notification: result.rows[0]
      }
    }


    const existing = await client.query(`
        SELECT * 
        FROM notifications
        WHERE event_record_id = $1
        AND channel = $2;
        `,
      [eventRecordId, channel]
    );

     return{
      created: false,
      notification: existing.rows[0]
     };
     
  } finally {
    client.release();
  }
};



export const updateNotificationStatus = async (
  notificationId: string,
  status: string
) => {
  const client = await pool.connect();

  try {
    const result = await client.query(
      `
      UPDATE notifications
      SET status = $1
      WHERE id = $2
      RETURNING *;
      `,
      [status, notificationId]
    );

    return result.rows[0];

  } catch (error) {
    console.log("update notification error", error);
    throw error;
  } finally {
    client.release();
  }
};
