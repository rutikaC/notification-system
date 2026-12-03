import express from "express";
import dotenv from "dotenv"
import cors from "cors"
import { connectDB } from "./config/db.js";
dotenv.config();
import { applicationRoutes } from "./routes/applicationRoutes.js";
import { eventRoutes } from "./routes/eventRoutes.js";
import { redisConnection } from "./config/redis.js";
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

// Redis connection
redisConnection.on("connect", () => {
    console.log("Redis connected successfully!");
});

redisConnection.on("error", (error) => {
    console.log("Redis connection error:", error);
})


// Routes 
app.use("/api/applications", applicationRoutes);
app.use("/api/events", eventRoutes)


// app listen 
app.listen(PORT , () => {
    console.log(`app is runing on ${PORT}`);
});