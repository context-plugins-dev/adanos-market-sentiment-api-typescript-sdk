import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorHealthResponseSchema, type ErrorHealthResponse } from "./unions/error-health-response.js";
import {
  schedulerHealthResponseSchema,
  type SchedulerHealthResponse,
} from "./unions/scheduler-health-response.js";
import { serviceSchema, type Service } from "./unions/service.js";
import { versionSchema, type Version } from "./unions/version.js";

/** API health status. */
export type HealthResponse = {
  /** Current health status */
  status: string;
  /** Service identifier */
  service?: Service;
  /** Service version */
  version?: Version;
  /**
   * Mentions observed in the most recent scrape cycle; returns 0 when scrape telemetry is
   * unavailable.
   *
   * @default 0
   */
  totalMentions?: number;
  /**
   * Distinct tickers observed in the most recent scrape cycle; returns 0 when scrape telemetry is
   * unavailable.
   *
   * @default 0
   */
  tickersTracked?: number;
  /** Scheduler status information */
  scheduler?: SchedulerHealthResponse;
  /** Error message if unhealthy */
  error?: ErrorHealthResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const healthResponseSchema: Schema<HealthResponse> = s.object<HealthResponse>(
  {
    status: s.string(),
    service: s.optional(s.lazy(() => serviceSchema)),
    version: s.optional(s.lazy(() => versionSchema)),
    totalMentions: s.defaulted(s.int(), 0),
    tickersTracked: s.defaulted(s.int(), 0),
    scheduler: s.optional(s.lazy(() => schedulerHealthResponseSchema)),
    error: s.optional(s.lazy(() => errorHealthResponseSchema)),
    _keysMap: {
      totalMentions: "total_mentions",
      tickersTracked: "tickers_tracked",
    },
  },
  { additionalProperties: s.json() },
);
