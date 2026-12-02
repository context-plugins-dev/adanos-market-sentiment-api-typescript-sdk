import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lastScrape3Schema, type LastScrape3 } from "./unions/last-scrape3.js";
import { note3Schema, type Note3 } from "./unions/note3.js";

/** X/Twitter data collection status. */
export type XSchedulerStatus = {
  /** Whether data collection is running (reported within the last 90 minutes) */
  running: boolean;
  /** ISO timestamp of last completed scrape cycle */
  lastScrape?: LastScrape3;
  /** Total completed scrape cycles since worker start @default 0 */
  scrapeCount?: number;
  /** Total failed scrape cycles @default 0 */
  errorCount?: number;
  /** Success rate (success_count / scrape_count) @default 0 */
  successRate?: number;
  /** Additional status info (e.g., worker crash warning) */
  note?: Note3;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const xSchedulerStatusSchema: Schema<XSchedulerStatus> = s.object<XSchedulerStatus>(
  {
    running: s.boolean(),
    lastScrape: s.optional(s.lazy(() => lastScrape3Schema)),
    scrapeCount: s.defaulted(s.int(), 0),
    errorCount: s.defaulted(s.int(), 0),
    successRate: s.defaulted(s.float64(), 0),
    note: s.optional(s.lazy(() => note3Schema)),
    _keysMap: {
      lastScrape: "last_scrape",
      scrapeCount: "scrape_count",
      errorCount: "error_count",
      successRate: "success_rate",
    },
  },
  { additionalProperties: s.json() },
);
