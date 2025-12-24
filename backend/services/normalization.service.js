import parseDate from "../utils/dateParser.utils.js";

/**
 * Normalize raw event into canonical internal format.
 * Returns normalized object OR null if normalization is impossible.
 */
const normalizeEvent = (rawEvent) => {
  try {
    const { source, payload } = rawEvent;

    if (!payload || typeof payload !== "object") {
      return null;
    }

    /**
     * Flexible field extraction
     * Different clients may use different names
     */
    const clientId = source || payload.client || payload.client_id;
    const metric = payload.metric || payload.type || payload.name;
    const amountRaw = payload.amount || payload.value || payload.total;
    const timestampRaw =
      payload.timestamp || payload.time || payload.created_at;

    if (!clientId || !metric || amountRaw === undefined) {
      return null;
    }

    const amount = Number(amountRaw);
    if (isNaN(amount)) return null;

    const parsedDate = parseDate(timestampRaw);
    if (!parsedDate) return null;

    return {
      clientId,
      metric,
      amount,
      timestamp: parsedDate,
      extra: payload, // keep original payload for future-proofing
    };
  } catch (error) {
    // Never throw — normalization must be safe
    return null;
  }
};

export default normalizeEvent;
