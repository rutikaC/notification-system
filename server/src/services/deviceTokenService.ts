import { pool } from "../config/db.js";

export const getDeviceTokens = async (userId: string) => {

    const result = await pool.query(`
        SELECT token
        FROM device_tokens
        WHERE user_id = $1`,
    [userId]
);

    return result.rows;
};