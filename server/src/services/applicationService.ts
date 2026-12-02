import {pool} from "../config/db.js"

export const getApplication = async() => {
    const result = await pool.query(
        "SELECT * FROM applications"
    );

    return result.rows;
}