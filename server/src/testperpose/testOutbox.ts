import { getPendingOutboxEvents } from "../services/outboxService.js";
import { pool } from "../config/db.js";


const testOutbox = async() => {
    try {
        const events = await getPendingOutboxEvents();

        console.log("Pending outbox events:", events);
    } catch (error) {
        console.log("Test failed:", error);
    }finally{
        await pool.end();
    }
}

testOutbox();