import Event from "../models/Event.model.js";
import generateFingerprint from "../utils/fingerprint.utils.js";

/**
 * Create or fetch an event safely using fingerprint-based deduplication.
 * Returns:
 *  - { event, isDuplicate }
 */
const createOrGetEvent = async (normalizedEvent, rawEventId) => {
  const fingerprint = generateFingerprint(normalizedEvent);

  try {
    // Try creating a new event (happy path)
    const event = await Event.create({
      clientId: normalizedEvent.clientId,
      metric: normalizedEvent.metric,
      amount: normalizedEvent.amount,
      timestamp: normalizedEvent.timestamp,
      fingerprint,
      rawEventId,
      status: "processing",
    });

    return { event, isDuplicate: false };
  } catch (error) {
    // Duplicate fingerprint → event already exists
    if (error.code === 11000) {
      const existingEvent = await Event.findOne({ fingerprint });

      return { event: existingEvent, isDuplicate: true };
    }

    throw error;
  }
};

export default createOrGetEvent;
