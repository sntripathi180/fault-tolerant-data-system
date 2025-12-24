import Event from "../models/Event.model.js";
import Aggregate from "../models/Aggregate.model.js";

/**
 * Helper to compute daily aggregation window
 */
const getDailyWindow = (date) => {
  const start = new Date(date);
  start.setUTCHours(0, 0, 0, 0);

  const end = new Date(start);
  end.setUTCDate(end.getUTCDate() + 1);

  return { windowStart: start, windowEnd: end };
};

/**
 * Process a single event safely
 */
const processEvent = async (event) => {
  const { clientId, metric, amount, timestamp } = event;
  const { windowStart, windowEnd } = getDailyWindow(timestamp);

  // Idempotent upsert for aggregate
  await Aggregate.updateOne(
    { clientId, metric, windowStart },
    {
      $setOnInsert: { windowEnd },
      $inc: {
        totalAmount: amount,
        count: 1,
      },
    },
    { upsert: true }
  );

  event.status = "processed";
  event.processedAt = new Date();
  await event.save();
};

/**
 * Background worker loop
 * (simple polling for assignment purpose)
 */
const runAggregationWorker = async () => {
  const pendingEvents = await Event.find({
    status: "processing",
  }).limit(10);

  for (const event of pendingEvents) {
    try {
      await processEvent(event);
    } catch (error) {
      event.status = "failed";
      event.errorReason = error.message;
      await event.save();
    }
  }
};

export default runAggregationWorker;
