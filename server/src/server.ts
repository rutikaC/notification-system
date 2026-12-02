import express from "express";
import dotenv from "dotenv"
import cors from "cors"
import { connectDB } from "./config/db.js";
dotenv.config();
import { applicationRoutes } from "./routes/applicationRoutes.js";
const app = express();

const PORT= Number(process.env.PORT )|| 500;

app.use(express.json());
app.use(cors());

connectDB();


app.get("/", (req, res) => {
    console.log("Root route is called.")
    res.status(200)
    .json({
        success: true,
        message:"Server is runing..."
    })
});


app.use("/api/applications", applicationRoutes);

app.listen(PORT , () => {
    console.log(`app is runing on ${PORT}`);
});