import { createNotification } from "../services/notificationService.js";

async function testNotification() {
  const first = await createNotification(
    "0c180f24-2c94-47c2-a5ea-04b3ec10e3d6",
    "user_101",
    "email",
    "Test notification"
  );

  console.log("First call:", first);

  const second = await createNotification(
    "0c180f24-2c94-47c2-a5ea-04b3ec10e3d6",
    "user_101",
    "email",
    "Test notification"
  );

  console.log("Second call:", second);
}

testNotification().catch(console.error);