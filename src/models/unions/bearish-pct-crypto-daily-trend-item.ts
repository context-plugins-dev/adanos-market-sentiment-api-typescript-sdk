import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Bearish mention percentage for the day, calculated from negative sentiment-classified mentions
 */
export type BearishPctCryptoDailyTrendItem = number;

export const bearishPctCryptoDailyTrendItemInternalSchema: Schema<BearishPctCryptoDailyTrendItem> =
  s.of<BearishPctCryptoDailyTrendItem>(s.union([s.int()]));

export const bearishPctCryptoDailyTrendItemSchema: Schema<BearishPctCryptoDailyTrendItem> = s.lazySchema(() =>
  s.of<BearishPctCryptoDailyTrendItem>(s.union([s.int().check(s.gte(0), s.lte(100))])),
);
