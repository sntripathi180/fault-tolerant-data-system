import express from "express";
import cors from "cors";

import eventRoutes from "./routes/event.routes.js";
import aggregateRoutes from "./routes/aggregate.routes.js";
import errorMiddleware from "./middlewares/error.middleware.js";
import validateJsonMiddleware from "./middlewares/validatdeJson.middleware.js";

const app = express();

/**
 * ------------------
 * Global Middleware
 * ------------------
 */

// Enable CORS (open for assignment simplicity)
app.use(cors());

// Parse incoming JSON safely
app.use(express.json({ limit: "1mb" }));

// Reject invalid JSON early
app.use(validateJsonMiddleware);

/**
 * ------------------
 * Routes
 * ------------------
 */

app.use("/api/events", eventRoutes);
app.use("/api/aggregates", aggregateRoutes);

/**
 * ------------------
 * Health Check
 * ------------------
 */
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    timestamp: new Date().toISOString(),
  });
});

/**
 * ------------------
 * Global Error Handler
 * ------------------
 */
app.use(errorMiddleware);

export default app;
