import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Outcome-aware bearish market-direction percentage for this date */
export type BearishPctPolymarketDailyTrendItem = number;

export const bearishPctPolymarketDailyTrendItemInternalSchema: Schema<BearishPctPolymarketDailyTrendItem> =
  s.of<BearishPctPolymarketDailyTrendItem>(s.union([s.int()]));

export const bearishPctPolymarketDailyTrendItemSchema: Schema<BearishPctPolymarketDailyTrendItem> =
  s.lazySchema(() =>
    s.of<BearishPctPolymarketDailyTrendItem>(s.union([s.int().check(s.gte(0), s.lte(100))])),
  );
