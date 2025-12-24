import express from "express";
import getAggregatesController from "../controller/aggregate.controller.js";

const router = express.Router();

/**
 * GET /api/aggregates
 * Query aggregated data
 */
router.get("/", getAggregatesController);

export default router;
