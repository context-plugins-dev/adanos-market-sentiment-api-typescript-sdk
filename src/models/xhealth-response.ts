import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { error1Schema, type Error1 } from "./unions/error1.js";
import { scheduler3Schema, type Scheduler3 } from "./unions/scheduler3.js";

/** X/Twitter service health status - aligned with Reddit health response. */
export type XHealthResponse = {
  /** Current health status (healthy/unhealthy) */
  status: string;
  /** Service identifier */
  service: string;
  /** Current API version */
  version: string;
  /**
   * Mentions observed in the most recent scrape cycle; returns 0 when scrape telemetry is
   * unavailable.
   */
  totalMentions: number;
  /**
   * Distinct tickers observed in the most recent scrape cycle; returns 0 when scrape telemetry is
   * unavailable.
   */
  tickersTracked: number;
  /** Data collection status */
  scheduler?: Scheduler3;
  /** Error message if unhealthy */
  error?: Error1;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const xHealthResponseSchema: Schema<XHealthResponse> = s.object<XHealthResponse>(
  {
    status: s.string(),
    service: s.string(),
    version: s.string(),
    totalMentions: s.int(),
    tickersTracked: s.int(),
    scheduler: s.optional(s.lazy(() => scheduler3Schema)),
    error: s.optional(s.lazy(() => error1Schema)),
    _keysMap: {
      totalMentions: "total_mentions",
      tickersTracked: "tickers_tracked",
    },
  },
  { additionalProperties: s.json() },
);
