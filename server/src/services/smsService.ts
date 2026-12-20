import { twilioClient } from "../config/sms.js";


export const sendSMS = async(to: string, message: string) => {
    try {
        
        const from = process.env.TWILIO_PHONE_NUMBER;

        if(!from){
            throw new Error("twilio phone number is missing");
        }

        const result = await twilioClient.messages.create({
            body:"sms_order_confirmation",
            from,
            to,
        });

        console.log("SMS submitted:", result.sid);
        return result;
    } catch (error) {
        console.log("sms worker error", error);
        throw error;
    }
}