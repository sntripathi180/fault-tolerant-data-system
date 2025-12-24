import mongoose from "mongoose";

const RawEventSchema = new mongoose.Schema(
  {
    source: {
      type: String,
      required: false,
    },

    payload: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },

    headers: {
      type: mongoose.Schema.Types.Mixed,
      required: false,
    },

    receivedAt: {
      type: Date,
      default: Date.now,
    },

    status: {
      type: String,
      enum: ["received", "rejected"],
      default: "received",
    },

    errorReason: {
      type: String,
    },
  },
  {
    versionKey: false,
  }
);

const RawEvent = mongoose.model("RawEvent", RawEventSchema);

export default RawEvent;
