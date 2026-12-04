import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lastScrapeXSchedulerStatusSchema,
  type LastScrapeXSchedulerStatus,
} from "./unions/last-scrape-xscheduler-status.js";
import { noteXSchedulerStatusSchema, type NoteXSchedulerStatus } from "./unions/note-xscheduler-status.js";

/** X/Twitter data collection status. */
export type XSchedulerStatus = {
  /** Whether data collection is running (reported within the last 90 minutes) */
  running: boolean;
  /** ISO timestamp of last completed scrape cycle */
  lastScrape?: LastScrapeXSchedulerStatus;
  /** Total completed scrape cycles since worker start @default 0 */
  scrapeCount?: number;
  /** Total failed scrape cycles @default 0 */
  errorCount?: number;
  /** Success rate (success_count / scrape_count) @default 0 */
  successRate?: number;
  /** Additional status info (e.g., worker crash warning) */
  note?: NoteXSchedulerStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const xSchedulerStatusSchema: Schema<XSchedulerStatus> = s.object<XSchedulerStatus>(
  {
    running: s.boolean(),
    lastScrape: s.optional(s.lazy(() => lastScrapeXSchedulerStatusSchema)),
    scrapeCount: s.defaulted(s.int(), 0),
    errorCount: s.defaulted(s.int(), 0),
    successRate: s.defaulted(s.float64(), 0),
    note: s.optional(s.lazy(() => noteXSchedulerStatusSchema)),
    _keysMap: {
      lastScrape: "last_scrape",
      scrapeCount: "scrape_count",
      errorCount: "error_count",
      successRate: "success_rate",
    },
  },
  { additionalProperties: s.json() },
);
