import RawEvent from "../models/RawEvent.model.js";
import normalizeEvent from "./normalization.service.js";
import createOrGetEvent from "./deduplication.service.js";

/**
 * Main ingestion pipeline
 */
const ingestEvent = async ({ source, payload, headers }) => {
  /**
   * Step 1: Persist raw event (append-only)
   */
  const rawEvent = await RawEvent.create({
    source,
    payload,
    headers,
  });

  /**
   * Step 2: Normalize
   */
  const normalized = normalizeEvent({
    source,
    payload,
  });

  if (!normalized) {
    rawEvent.status = "rejected";
    rawEvent.errorReason = "Normalization failed";
    await rawEvent.save();

    return {
      status: "rejected",
      reason: "Normalization failed",
    };
  }

  /**
   * Step 3: Deduplication & Event ledger insert
   */
  const { event, isDuplicate } = await createOrGetEvent(
    normalized,
    rawEvent._id
  );

  /**
   * NOTE:
   * If duplicate and already processed, we do nothing further.
   * If duplicate but processing/failed, retry logic can handle it later.
   */
  return {
    status: isDuplicate ? "duplicate" : "accepted",
    eventId: event._id,
  };
};

export default ingestEvent;
