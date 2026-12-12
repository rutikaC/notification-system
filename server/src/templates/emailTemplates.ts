

export const emailTemplate = (
    eventType: string,
    userId: string
)=>{
    return `
      <div style="font-family: Arial, sans-serif; padding: 20px;">
      <h2>Notification Service</h2>

      <p>Hello,</p>

      <p>
        A new <strong>${eventType}</strong> event has been received
        for user <strong>${userId}</strong>.
      </p>

      <p>
        Please check your account for more details.
      </p>

      <br />

      <p>Regards,</p>
      <p>Notification Service Team</p>
    </div>
    `
}