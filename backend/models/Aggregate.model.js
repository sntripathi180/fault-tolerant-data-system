import mongoose from "mongoose";

const AggregateSchema = new mongoose.Schema(
  {
    clientId: {
      type: String,
      required: true,
      index: true,
    },

    metric: {
      type: String,
      required: true,
      index: true,
    },

    /**
     * Time window for aggregation (e.g., daily)
     */
    windowStart: {
      type: Date,
      required: true,
      index: true,
    },

    windowEnd: {
      type: Date,
      required: true,
    },

    totalAmount: {
      type: Number,
      default: 0,
    },

    count: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

/**
 * Ensure one aggregate per client + metric + window
 */
AggregateSchema.index(
  { clientId: 1, metric: 1, windowStart: 1 },
  { unique: true }
);

const Aggregate = mongoose.model("Aggregate", AggregateSchema);

export default Aggregate;
