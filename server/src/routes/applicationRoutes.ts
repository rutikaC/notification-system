import express from "express"
import { Router } from "express";
import { getApplication } from "../services/applicationService.js";

export const applicationRoutes = express.Router();


applicationRoutes.get("/", async (req, res) => {
    try {
        const result = await getApplication();

        return res.status(200)
        .json({
            success: true,
            data: result
        })
    } catch (error) {
        console.log("getApplication route error:", error);

        return res.status(500)
        .json({
            success: false,
            message: "Internal server error"
        })
    }
});