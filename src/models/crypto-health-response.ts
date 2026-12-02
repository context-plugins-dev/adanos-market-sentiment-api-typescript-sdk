import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { error2Schema, type Error2 } from "./unions/error2.js";
import { scheduler2Schema, type Scheduler2 } from "./unions/scheduler2.js";
import { service1Schema, type Service1 } from "./unions/service1.js";
import { version1Schema, type Version1 } from "./unions/version1.js";

/** Health response for Reddit Crypto service. */
export type CryptoHealthResponse = {
  status: string;
  service?: Service1;
  version?: Version1;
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
  scheduler?: Scheduler2;
  error?: Error2;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cryptoHealthResponseSchema: Schema<CryptoHealthResponse> = s.object<CryptoHealthResponse>(
  {
    status: s.string(),
    service: s.optional(s.lazy(() => service1Schema)),
    version: s.optional(s.lazy(() => version1Schema)),
    totalMentions: s.defaulted(s.int(), 0),
    tokensTracked: s.defaulted(s.int(), 0),
    scheduler: s.optional(s.lazy(() => scheduler2Schema)),
    error: s.optional(s.lazy(() => error2Schema)),
    _keysMap: {
      totalMentions: "total_mentions",
      tokensTracked: "tokens_tracked",
    },
  },
  { additionalProperties: s.json() },
);
