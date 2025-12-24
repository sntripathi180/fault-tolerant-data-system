import ingestEvent from "../services/ingestion.service.js";

/**
 * POST /api/events
 */
const ingestEventController = async (req, res, next) => {
  try {
    const { source, payload } = req.body;

    const result = await ingestEvent({
      source,
      payload,
      headers: req.headers,
    });

    /**
     * Response semantics:
     * - accepted / duplicate → 202
     * - rejected → 422
     */
    if (result.status === "rejected") {
      return res.status(422).json({
        success: false,
        status: result.status,
        reason: result.reason,
      });
    }

    return res.status(202).json({
      success: true,
      status: result.status,
      eventId: result.eventId,
    });
  } catch (error) {
    next(error);
  }
};

export default ingestEventController;
