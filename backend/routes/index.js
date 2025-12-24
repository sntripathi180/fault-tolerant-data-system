import express from "express";
import eventRoutes from "./event.routes.js";
import aggregateRoutes from "./aggregate.routes.js";

const router = express.Router();

router.use("/events", eventRoutes);
router.use("/aggregates", aggregateRoutes);

export default router;
