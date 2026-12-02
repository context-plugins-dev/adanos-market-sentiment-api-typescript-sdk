import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** UTC-day trade count from the selected in-period snapshot */
export type TradeCount1 = number;

export const tradeCount1InternalSchema: Schema<TradeCount1> = s.of<TradeCount1>(s.union([s.int()]));

export const tradeCount1Schema: Schema<TradeCount1> = s.lazySchema(() =>
  s.of<TradeCount1>(s.union([s.int().check(s.gte(0))])),
);
