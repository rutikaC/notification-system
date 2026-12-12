import { io } from "socket.io-client";

const socket = io("http://localhost:5001");

socket.on("connect", () => {
    console.log("Connected to Notification-system: ", socket.id);
    socket.emit("join-room", "user_101");

socket.on("new-notification", (notification) => {
    console.log("Received notification:", notification);
});
});