import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Aggregated health counts */
export type RootHealthSummary2 = {
  /** Number of platform health checks */
  total: number;
  /** Number of checks that reported healthy */
  healthy: number;
  /** Number of checks that reported unhealthy or timed out */
  unhealthy: number;
  /** Service identifiers that reported unhealthy or timed out */
  unhealthyServices: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rootHealthSummary2Schema: Schema<RootHealthSummary2> = s.object<RootHealthSummary2>(
  {
    total: s.int(),
    healthy: s.int(),
    unhealthy: s.int(),
    unhealthyServices: s.array(s.string()),
    _keysMap: {
      unhealthyServices: "unhealthy_services",
    },
  },
  { additionalProperties: s.json() },
);
