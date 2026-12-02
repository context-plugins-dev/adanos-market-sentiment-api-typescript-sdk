import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Trade count in period */
export type TradeCount = number;

export const tradeCountInternalSchema: Schema<TradeCount> = s.of<TradeCount>(s.union([s.int()]));

export const tradeCountSchema: Schema<TradeCount> = s.lazySchema(() =>
  s.of<TradeCount>(s.union([s.int().check(s.gte(0))])),
);
