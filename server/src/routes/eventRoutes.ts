import express from "express";
import { handleCreateEvent } from "../controllers/eventController.js";
import { validateRequest } from "../middlewares/validateRequest.js";
import { eventSchema } from "../validators/eventValidator.js";

export const eventRoutes = express.Router();

eventRoutes.post("/", validateRequest(eventSchema),
    handleCreateEvent);