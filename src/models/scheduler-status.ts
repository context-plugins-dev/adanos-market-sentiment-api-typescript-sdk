import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lastScrapeSchedulerStatusSchema,
  type LastScrapeSchedulerStatus,
} from "./unions/last-scrape-scheduler-status.js";
import { noteSchedulerStatusSchema, type NoteSchedulerStatus } from "./unions/note-scheduler-status.js";
import { successRateSchema, type SuccessRate } from "./unions/success-rate.js";

/** Scheduler status information. */
export type SchedulerStatus = {
  /** Whether data collection is running */
  running: boolean;
  /** ISO timestamp of last scrape (null if never run) */
  lastScrape?: LastScrapeSchedulerStatus;
  /** Total number of scrapes performed @default 0 */
  scrapeCount?: number;
  /** Total number of scrape errors/failures @default 0 */
  errorCount?: number;
  /** Scrape success rate (0.0-1.0) */
  successRate?: SuccessRate;
  /** Additional status information, for example why collection is not running */
  note?: NoteSchedulerStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const schedulerStatusSchema: Schema<SchedulerStatus> = s.object<SchedulerStatus>(
  {
    running: s.boolean(),
    lastScrape: s.optional(s.lazy(() => lastScrapeSchedulerStatusSchema)),
    scrapeCount: s.defaulted(s.int(), 0),
    errorCount: s.defaulted(s.int(), 0),
    successRate: s.optional(s.lazy(() => successRateSchema)),
    note: s.optional(s.lazy(() => noteSchedulerStatusSchema)),
    _keysMap: {
      lastScrape: "last_scrape",
      scrapeCount: "scrape_count",
      errorCount: "error_count",
      successRate: "success_rate",
    },
  },
  { additionalProperties: s.json() },
);
