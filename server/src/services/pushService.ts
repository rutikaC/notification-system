import { getMessaging } from "firebase-admin/messaging";

export const sendPushNotification = async(
    deviceToken: string,
    title: string,
    body: string
) => {
    try {
        const message = await getMessaging().send({
            token: deviceToken,
            notification:{
                title: title,
                body: body
            }
        });

        return message;
        
    } catch (error) {
        console.log("Push service error", error);
        throw error;
    }
};