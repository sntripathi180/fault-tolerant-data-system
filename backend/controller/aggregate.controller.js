import Aggregate from "../models/Aggregate.model.js";

/**
 * GET /api/aggregates
 * Query params:
 *  - clientId
 *  - metric
 *  - from (ISO date)
 *  - to   (ISO date)
 */
const getAggregatesController = async (req, res, next) => {
  try {
    const { clientId, metric, from, to } = req.query;

    const query = {};

    if (clientId) query.clientId = clientId;
    if (metric) query.metric = metric;

    if (from || to) {
      query.windowStart = {};
      if (from) query.windowStart.$gte = new Date(from);
      if (to) query.windowStart.$lte = new Date(to);
    }

    const aggregates = await Aggregate.find(query).sort({
      windowStart: 1,
    });

    return res.status(200).json({
      success: true,
      count: aggregates.length,
      data: aggregates,
    });
  } catch (error) {
    next(error);
  }
};

export default getAggregatesController;
