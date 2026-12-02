import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Share of current open snapshot markets with outcome-aware directional evidence */
export type DirectionalCoverage = number;

export const directionalCoverageInternalSchema: Schema<DirectionalCoverage> = s.of<DirectionalCoverage>(
  s.union([s.float64()]),
);

export const directionalCoverageSchema: Schema<DirectionalCoverage> = s.lazySchema(() =>
  s.of<DirectionalCoverage>(s.union([s.float64().check(s.gte(0), s.lte(1))])),
);
