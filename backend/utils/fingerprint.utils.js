import crypto from "crypto";

/**
 * Create a deterministic fingerprint for an event
 * IMPORTANT: Order and normalization matter
 */
const generateFingerprint = ({ clientId, metric, amount, timestamp }) => {
  const canonicalString = [
    `clientId:${clientId}`,
    `metric:${metric}`,
    `amount:${Number(amount)}`,
    `timestamp:${new Date(timestamp).toISOString()}`,
  ].join("|");

  return crypto
    .createHash("sha256")
    .update(canonicalString)
    .digest("hex");
};

export default generateFingerprint;
