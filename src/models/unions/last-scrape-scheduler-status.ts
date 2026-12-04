import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** ISO timestamp of last scrape (null if never run) */
export type LastScrapeSchedulerStatus = string;

export const lastScrapeSchedulerStatusSchema: Schema<LastScrapeSchedulerStatus> =
  s.of<LastScrapeSchedulerStatus>(s.union([s.string()]));
