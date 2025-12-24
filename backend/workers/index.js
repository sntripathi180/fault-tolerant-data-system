import runAggregationWorker from "./aggregation.worker.js";

const WORKER_INTERVAL_MS = 3000; // every 3 seconds

const startWorkers = () => {
  console.log("🛠️ Aggregation worker started");

  setInterval(async () => {
    try {
      await runAggregationWorker();
    } catch (error) {
      console.error("❌ Aggregation worker error:", error);
    }
  }, WORKER_INTERVAL_MS);
};

export default startWorkers;
