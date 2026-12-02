import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Share of current open snapshot markets without trades in the latest UTC day */
export type ZeroTradeMarketPct = number;

export const zeroTradeMarketPctInternalSchema: Schema<ZeroTradeMarketPct> = s.of<ZeroTradeMarketPct>(
  s.union([s.float64()]),
);

export const zeroTradeMarketPctSchema: Schema<ZeroTradeMarketPct> = s.lazySchema(() =>
  s.of<ZeroTradeMarketPct>(s.union([s.float64().check(s.gte(0), s.lte(1))])),
);
