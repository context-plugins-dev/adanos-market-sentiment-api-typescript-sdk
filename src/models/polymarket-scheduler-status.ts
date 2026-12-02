import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lastScrapeSchema, type LastScrape } from "./unions/last-scrape.js";
import { noteSchema, type Note } from "./unions/note.js";

/** Polymarket data collection status. */
export type PolymarketSchedulerStatus = {
  /** Whether data collection is running */
  running: boolean;
  /** ISO timestamp of last scrape */
  lastScrape?: LastScrape;
  /** Total scrape cycles @default 0 */
  scrapeCount?: number;
  /** Total failed cycles @default 0 */
  errorCount?: number;
  /** Success ratio @default 0 */
  successRate?: number;
  /** Additional worker status note */
  note?: Note;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const polymarketSchedulerStatusSchema: Schema<PolymarketSchedulerStatus> =
  s.object<PolymarketSchedulerStatus>(
    {
      running: s.boolean(),
      lastScrape: s.optional(s.lazy(() => lastScrapeSchema)),
      scrapeCount: s.defaulted(s.int(), 0),
      errorCount: s.defaulted(s.int(), 0),
      successRate: s.defaulted(s.float64(), 0),
      note: s.optional(s.lazy(() => noteSchema)),
      _keysMap: {
        lastScrape: "last_scrape",
        scrapeCount: "scrape_count",
        errorCount: "error_count",
        successRate: "success_rate",
      },
    },
    { additionalProperties: s.json() },
  );
