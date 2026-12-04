import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** ISO timestamp of last completed scrape cycle */
export type LastScrapeXSchedulerStatus = string;

export const lastScrapeXSchedulerStatusSchema: Schema<LastScrapeXSchedulerStatus> =
  s.of<LastScrapeXSchedulerStatus>(s.union([s.string()]));
