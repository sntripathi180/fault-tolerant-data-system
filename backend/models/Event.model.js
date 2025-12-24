import mongoose from "mongoose";

const EventSchema = new mongoose.Schema(
  {
    clientId: {
      type: String,
      required: true,
      index: true,
    },

    metric: {
      type: String,
      required: true,
    },

    amount: {
      type: Number,
      required: true,
    },

    timestamp: {
      type: Date,
      required: true,
      index: true,
    },

    /**
     * Fingerprint is used for idempotency & deduplication
     * Same logical event → same fingerprint
     */
    fingerprint: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },

    /**
     * Reference back to raw event for traceability
     */
    rawEventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "RawEvent",
      required: true,
    },

    status: {
      type: String,
      enum: ["processing", "processed", "failed"],
      default: "processing",
      index: true,
    },

    processedAt: {
      type: Date,
    },

    errorReason: {
      type: String,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

const Event = mongoose.model("Event", EventSchema);

export default Event;
