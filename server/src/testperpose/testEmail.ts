
import { sendEmail } from "../services/emailService.js";

const testEmail = async () => {
    try {
        const result = await sendEmail(
            "your_email@gmail.com",
            "NotifyFlow Email Test",
            "Hello! This is a test email sent using Nodemailer from NotifyFlow.",
            "user_103"
        );

        console.log("Email sent successfully!");
        console.log("Message ID:", result.messageId);

    } catch (error) {
        console.log("Email test failed:", error);
    }
};

testEmail();
