import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lastScrape1Schema, type LastScrape1 } from "./unions/last-scrape1.js";
import { note1Schema, type Note1 } from "./unions/note1.js";
import { successRateSchema, type SuccessRate } from "./unions/success-rate.js";

/** Scheduler status information. */
export type SchedulerStatus = {
  /** Whether data collection is running */
  running: boolean;
  /** ISO timestamp of last scrape (null if never run) */
  lastScrape?: LastScrape1;
  /** Total number of scrapes performed @default 0 */
  scrapeCount?: number;
  /** Total number of scrape errors/failures @default 0 */
  errorCount?: number;
  /** Scrape success rate (0.0-1.0) */
  successRate?: SuccessRate;
  /** Additional status information, for example why collection is not running */
  note?: Note1;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const schedulerStatusSchema: Schema<SchedulerStatus> = s.object<SchedulerStatus>(
  {
    running: s.boolean(),
    lastScrape: s.optional(s.lazy(() => lastScrape1Schema)),
    scrapeCount: s.defaulted(s.int(), 0),
    errorCount: s.defaulted(s.int(), 0),
    successRate: s.optional(s.lazy(() => successRateSchema)),
    note: s.optional(s.lazy(() => note1Schema)),
    _keysMap: {
      lastScrape: "last_scrape",
      scrapeCount: "scrape_count",
      errorCount: "error_count",
      successRate: "success_rate",
    },
  },
  { additionalProperties: s.json() },
);
