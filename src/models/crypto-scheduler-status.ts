import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lastScrape2Schema, type LastScrape2 } from "./unions/last-scrape2.js";
import { note2Schema, type Note2 } from "./unions/note2.js";
import { successRate1Schema, type SuccessRate1 } from "./unions/success-rate1.js";

/** Reddit Crypto data collection status. */
export type CryptoSchedulerStatus = {
  /** Whether data collection is running */
  running: boolean;
  /** Last scrape timestamp */
  lastScrape?: LastScrape2;
  /** Total scrapes @default 0 */
  scrapeCount?: number;
  /** Total failed scrapes @default 0 */
  errorCount?: number;
  /** Success ratio */
  successRate?: SuccessRate1;
  /** Timed-out collection attempts since the last successful reset. @default 0 */
  timedOutScrapeThreads?: number;
  /** Additional status information */
  note?: Note2;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cryptoSchedulerStatusSchema: Schema<CryptoSchedulerStatus> = s.object<CryptoSchedulerStatus>(
  {
    running: s.boolean(),
    lastScrape: s.optional(s.lazy(() => lastScrape2Schema)),
    scrapeCount: s.defaulted(s.int(), 0),
    errorCount: s.defaulted(s.int(), 0),
    successRate: s.optional(s.lazy(() => successRate1Schema)),
    timedOutScrapeThreads: s.defaulted(s.int(), 0),
    note: s.optional(s.lazy(() => note2Schema)),
    _keysMap: {
      lastScrape: "last_scrape",
      scrapeCount: "scrape_count",
      errorCount: "error_count",
      successRate: "success_rate",
      timedOutScrapeThreads: "timed_out_scrape_threads",
    },
  },
  { additionalProperties: s.json() },
);
