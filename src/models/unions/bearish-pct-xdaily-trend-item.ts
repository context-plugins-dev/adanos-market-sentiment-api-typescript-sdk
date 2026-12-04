import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Bearish tweet percentage for this date, calculated from negative sentiment-classified tweets */
export type BearishPctXDailyTrendItem = number;

export const bearishPctXDailyTrendItemInternalSchema: Schema<BearishPctXDailyTrendItem> =
  s.of<BearishPctXDailyTrendItem>(s.union([s.int()]));

export const bearishPctXDailyTrendItemSchema: Schema<BearishPctXDailyTrendItem> = s.lazySchema(() =>
  s.of<BearishPctXDailyTrendItem>(s.union([s.int().check(s.gte(0), s.lte(100))])),
);
