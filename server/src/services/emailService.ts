
import { transporter } from "../config/email.js";

export const sendEmail = async (
    to: string,
    subject: string,
    message: string
) => {
    try {
        return await transporter.sendMail({
            from: process.env.SMTP_USER,
            to,
            subject,
            text: message,
        });
    } catch (error) {
        console.log("send email error", error);
        throw error;
    }
};
