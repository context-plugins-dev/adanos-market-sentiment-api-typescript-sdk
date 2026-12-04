import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorCryptoHealthResponseSchema,
  type ErrorCryptoHealthResponse,
} from "./unions/error-crypto-health-response.js";
import {
  schedulerCryptoHealthResponseSchema,
  type SchedulerCryptoHealthResponse,
} from "./unions/scheduler-crypto-health-response.js";
import {
  serviceCryptoHealthResponseSchema,
  type ServiceCryptoHealthResponse,
} from "./unions/service-crypto-health-response.js";
import {
  versionCryptoHealthResponseSchema,
  type VersionCryptoHealthResponse,
} from "./unions/version-crypto-health-response.js";

/** Health response for Reddit Crypto service. */
export type CryptoHealthResponse = {
  status: string;
  service?: ServiceCryptoHealthResponse;
  version?: VersionCryptoHealthResponse;
  /**
   * Mentions observed in the most recent scrape cycle; returns 0 when scrape telemetry is
   * unavailable.
   *
   * @default 0
   */
  totalMentions?: number;
  /**
   * Distinct symbols observed in the most recent scrape cycle; returns 0 when scrape telemetry is
   * unavailable.
   *
   * @default 0
   */
  tokensTracked?: number;
  scheduler?: SchedulerCryptoHealthResponse;
  error?: ErrorCryptoHealthResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cryptoHealthResponseSchema: Schema<CryptoHealthResponse> = s.object<CryptoHealthResponse>(
  {
    status: s.string(),
    service: s.optional(s.lazy(() => serviceCryptoHealthResponseSchema)),
    version: s.optional(s.lazy(() => versionCryptoHealthResponseSchema)),
    totalMentions: s.defaulted(s.int(), 0),
    tokensTracked: s.defaulted(s.int(), 0),
    scheduler: s.optional(s.lazy(() => schedulerCryptoHealthResponseSchema)),
    error: s.optional(s.lazy(() => errorCryptoHealthResponseSchema)),
    _keysMap: {
      totalMentions: "total_mentions",
      tokensTracked: "tokens_tracked",
    },
  },
  { additionalProperties: s.json() },
);
