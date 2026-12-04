import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  rootHealthSummaryVariantVsjtzkSchema,
  type RootHealthSummaryVariantVsjtzk,
} from "./root-health-summary-variant-vsjtzk.js";
import { statusSchema, type Status } from "./status.js";

/** Root API health status aggregated across platforms. */
export type RootHealthResponseError = {
  /** Aggregated root health status */
  status: Status;
  /** Root service identifier @default "adanos-api" */
  service?: string;
  /** Service version */
  version: string;
  /** Aggregated health counts */
  summary: RootHealthSummaryVariantVsjtzk;
  /** Per-platform health payloads keyed by service identifier */
  services: Record<string, Record<string, unknown>>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rootHealthResponseErrorSchema: Schema<RootHealthResponseError> =
  s.object<RootHealthResponseError>(
    {
      status: statusSchema,
      service: s.defaulted(s.string(), "adanos-api"),
      version: s.string(),
      summary: rootHealthSummaryVariantVsjtzkSchema,
      services: s.record(s.string(), s.record(s.string(), s.unknown())),
    },
    { additionalProperties: s.json() },
  );
