import express from "express";
import dotenv from "dotenv"
dotenv.config();
import cors from "cors"
import { connectDB } from "./config/db.js";
import { applicationRoutes } from "./routes/applicationRoutes.js";
import { eventRoutes } from "./routes/eventRoutes.js";
import { redisProducerConnection, redisWorkerConnection } from "./config/redis.js";
import "./config/email.js"
import "./workers/eventWorker.js"
import "./workers/emailWorker.js";
import "./workers/pushWorker.js"
import "./workers/smsWorker.js"
import "./workers/inAppWorker.js";
import "./workers/outboxWorker.js"
import { createServer } from "node:http";
import { Server } from "socket.io";
import { setIO } from "./config/socket.js";
import "./config/firebase.js"



const app = express();

const PORT= Number(process.env.PORT )|| 500;


// middlewares 
app.use(express.json());
app.use(cors());


// postger Db connetion 
connectDB();

// health check 
app.get("/", (req, res) => {
    console.log("Root route is called.")
    res.status(200)
    .json({
        success: true,
        message:"Server is runing..."
    })
});


// socket connecion
const server = createServer(app);

const io = new Server(server,{
    cors:{
        origin:"*",
        methods: ["GET", "POST"]
    }
});

setIO(io);

io.on("connection", (socket) =>{
    console.log("Client connected:", socket.id);

    socket.on("join-room", (userId: string) => {
        const roomName = `user_${userId}`;
        socket.join(roomName);

        console.log(`Socket ${socket.id} joined room ${roomName}`);
    });

    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
    })
})




// Redis  producer connection
redisProducerConnection.on("connect", () => {
    console.log("Redis connected successfully!");
});

redisProducerConnection.on("error", (error) => {
    console.log("Redis connection error:", error);
})

// redis worker

redisWorkerConnection.on("connect", () => {
    console.log("Redis connected successfully!");
});

redisWorkerConnection.on("error", (error) => {
    console.log("Redis connection error:", error);
})

// Routes 
app.use("/api/applications", applicationRoutes);
app.use("/api/events", eventRoutes)


// app listen 
server.listen(PORT , () => {
    console.log(`app is runing on ${PORT}`);
});