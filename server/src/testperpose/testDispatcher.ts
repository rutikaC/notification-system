import { dispatchPendingEvents } from "../services/outboxDispatcher.js"
import { pool  } from "../config/db.js";
import { eventQueue } from "../queues/eventQueue.js";

const testDispatcher = async() => {
    try {
        
        const events= await dispatchPendingEvents();

        console.log("Dispatch events ", events);
        return {
            success: true,
            dispatchCount: events
        }
    } catch (error) {
        console.log("Test failed", error);
    }finally{
        await eventQueue.close();
        await pool.end();
    }
}

testDispatcher();