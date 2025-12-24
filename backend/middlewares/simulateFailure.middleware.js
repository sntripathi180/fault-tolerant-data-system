/**
 * Simulate failure when requested by client
 * Triggered via:
 *  - Header: x-simulate-failure: true
 *  - Query:  ?simulateFailure=true
 */
const simulateFailureMiddleware = (req, res, next) => {
  const simulateFailure =
    req.headers["x-simulate-failure"] === "true" ||
    req.query.simulateFailure === "true";

  if (simulateFailure) {
    return res.status(500).json({
      success: false,
      error: "SimulatedFailure",
      message: "Intentional failure for testing retry behavior",
    });
  }

  next();
};

export default simulateFailureMiddleware;
