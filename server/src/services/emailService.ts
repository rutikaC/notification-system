import { emailTemplate } from "../templates/emailTemplates.js";
import { transporter } from "../config/email.js";


export const sendEmail = async (
    to: string,
    subject: string,
    eventType: string,
    userId: string
) => {
    try {

        const html = emailTemplate(
            eventType,
            userId
        );

        return await transporter.sendMail({
            from: process.env.SMTP_USER,
            to,
            subject,
            html,
        });
    } catch (error) {
        console.log("send email error", error);
        throw error;
    }
};
