import express from "express";
import ingestEventController from "../controller/event.controller.js";
import simulateFailureMiddleware from "../middlewares/simulateFailure.middleware.js";

const router = express.Router();

/**
 * POST /api/events
 * Ingest raw event
 */
router.post(
  "/",
  simulateFailureMiddleware, // optional failure simulation
  ingestEventController
);

export default router;
