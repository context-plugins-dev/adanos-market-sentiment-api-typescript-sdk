import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Number of currently open markets in the latest UTC-day snapshot for ticker; use this for
 * live-only market breadth
 */
export type CurrentMarketCount = number;

export const currentMarketCountInternalSchema: Schema<CurrentMarketCount> = s.of<CurrentMarketCount>(
  s.union([s.int()]),
);

export const currentMarketCountSchema: Schema<CurrentMarketCount> = s.lazySchema(() =>
  s.of<CurrentMarketCount>(s.union([s.int().check(s.gte(0))])),
);
