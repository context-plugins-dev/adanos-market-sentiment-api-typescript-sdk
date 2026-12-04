import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lastScrapeCryptoSchedulerStatusSchema,
  type LastScrapeCryptoSchedulerStatus,
} from "./unions/last-scrape-crypto-scheduler-status.js";
import {
  noteCryptoSchedulerStatusSchema,
  type NoteCryptoSchedulerStatus,
} from "./unions/note-crypto-scheduler-status.js";
import {
  successRateCryptoSchedulerStatusSchema,
  type SuccessRateCryptoSchedulerStatus,
} from "./unions/success-rate-crypto-scheduler-status.js";

/** Reddit Crypto data collection status. */
export type CryptoSchedulerStatus = {
  /** Whether data collection is running */
  running: boolean;
  /** Last scrape timestamp */
  lastScrape?: LastScrapeCryptoSchedulerStatus;
  /** Total scrapes @default 0 */
  scrapeCount?: number;
  /** Total failed scrapes @default 0 */
  errorCount?: number;
  /** Success ratio */
  successRate?: SuccessRateCryptoSchedulerStatus;
  /** Timed-out collection attempts since the last successful reset. @default 0 */
  timedOutScrapeThreads?: number;
  /** Additional status information */
  note?: NoteCryptoSchedulerStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cryptoSchedulerStatusSchema: Schema<CryptoSchedulerStatus> = s.object<CryptoSchedulerStatus>(
  {
    running: s.boolean(),
    lastScrape: s.optional(s.lazy(() => lastScrapeCryptoSchedulerStatusSchema)),
    scrapeCount: s.defaulted(s.int(), 0),
    errorCount: s.defaulted(s.int(), 0),
    successRate: s.optional(s.lazy(() => successRateCryptoSchedulerStatusSchema)),
    timedOutScrapeThreads: s.defaulted(s.int(), 0),
    note: s.optional(s.lazy(() => noteCryptoSchedulerStatusSchema)),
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
