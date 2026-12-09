import { pool } from "../config/db.js";

export const getEnabledChannels = async (
    { userId }: { userId: string }
) => {
  const client = await pool.connect();
  try {
    const result = await client.query(
      `
                SELECT channel
                FROM notification_preferences
                WHERE user_id = $1
                AND is_enabled = TRUE;
            `,
      [userId],
    );

    return result.rows.map((row) => row.channel);
  } catch (error) {
    console.log("error in getEnabledChannels", error);
    throw error;
  }finally{
    client.release();
  }
};
