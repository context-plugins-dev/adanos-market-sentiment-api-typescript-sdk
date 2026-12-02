import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Distinct markets that existed for ticker within the selected UTC window, counted by
 * market-catalog lifetime overlap
 */
export type MarketCount = number;

export const marketCountInternalSchema: Schema<MarketCount> = s.of<MarketCount>(s.union([s.int()]));

export const marketCountSchema: Schema<MarketCount> = s.lazySchema(() =>
  s.of<MarketCount>(s.union([s.int().check(s.gte(0))])),
);
