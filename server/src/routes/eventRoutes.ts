import express from "express";
import { handleCreateEvent } from "../controllers/eventController.js";

export const eventRoutes = express.Router();

eventRoutes.post("/", handleCreateEvent);