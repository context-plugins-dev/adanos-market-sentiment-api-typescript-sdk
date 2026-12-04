import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorHealthResponseSchema, type ErrorHealthResponse } from "./unions/error-health-response.js";
import {
  schedulerXHealthResponseSchema,
  type SchedulerXHealthResponse,
} from "./unions/scheduler-xhealth-response.js";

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
  scheduler?: SchedulerXHealthResponse;
  /** Error message if unhealthy */
  error?: ErrorHealthResponse;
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
    scheduler: s.optional(s.lazy(() => schedulerXHealthResponseSchema)),
    error: s.optional(s.lazy(() => errorHealthResponseSchema)),
    _keysMap: {
      totalMentions: "total_mentions",
      tickersTracked: "tickers_tracked",
    },
  },
  { additionalProperties: s.json() },
);
