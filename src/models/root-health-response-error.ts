import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rootHealthSummary2Schema, type RootHealthSummary2 } from "./root-health-summary2.js";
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
  summary: RootHealthSummary2;
  /** Per-platform health payloads keyed by service identifier */
  services: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rootHealthResponseErrorSchema: Schema<RootHealthResponseError> =
  s.object<RootHealthResponseError>(
    {
      status: statusSchema,
      service: s.defaulted(s.string(), "adanos-api"),
      version: s.string(),
      summary: rootHealthSummary2Schema,
      services: s.record(s.string(), s.unknown()),
    },
    { additionalProperties: s.json() },
  );
