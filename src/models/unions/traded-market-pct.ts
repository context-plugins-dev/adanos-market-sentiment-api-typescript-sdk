import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Share of current open snapshot markets with trades in the latest UTC day */
export type TradedMarketPct = number;

export const tradedMarketPctInternalSchema: Schema<TradedMarketPct> = s.of<TradedMarketPct>(
  s.union([s.float64()]),
);

export const tradedMarketPctSchema: Schema<TradedMarketPct> = s.lazySchema(() =>
  s.of<TradedMarketPct>(s.union([s.float64().check(s.gte(0), s.lte(1))])),
);
