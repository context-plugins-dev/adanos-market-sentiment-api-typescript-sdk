import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorSchema, type Error } from "./unions/error.js";
import { schedulerSchema, type Scheduler } from "./unions/scheduler.js";

/** Polymarket health response. */
export type PolymarketHealthResponse = {
  /** Current health status */
  status: string;
  /** Service identifier */
  service: string;
  /** API version */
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
  /** Polymarket worker status */
  scheduler?: Scheduler;
  /** Error message when unhealthy */
  error?: Error;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const polymarketHealthResponseProperties: s.Shape<PolymarketHealthResponse> = {
  status: s.string(),
  service: s.string(),
  version: s.string(),
  totalMentions: s.int(),
  tickersTracked: s.int(),
  scheduler: s.optional(s.lazy(() => schedulerSchema)),
  error: s.optional(s.lazy(() => errorSchema)),
  _keysMap: {
    totalMentions: "total_mentions",
    tickersTracked: "tickers_tracked",
  },
};

export const polymarketHealthResponseInternalSchema: Schema<PolymarketHealthResponse> =
  s.object<PolymarketHealthResponse>(polymarketHealthResponseProperties, { additionalProperties: s.json() });

export const polymarketHealthResponseSchema: Schema<PolymarketHealthResponse> = s.lazySchema(() =>
  s.object<PolymarketHealthResponse>(
    {
      ...polymarketHealthResponseProperties,
      totalMentions: s.int().check(s.gte(0)),
      tickersTracked: s.int().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
