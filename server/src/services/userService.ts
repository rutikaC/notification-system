import { pool } from "../config/db.js"

export const getUserById = async(userId: string) => {
    try {
        const result = await pool.query(`
            SELECT * 
            FROM users
            WHERE user_id = $1
            `,
        [userId]);

    
        return result.rows[0];
    } catch (error) {
        console.log("getUserById error", error);
        throw error;
    }
}