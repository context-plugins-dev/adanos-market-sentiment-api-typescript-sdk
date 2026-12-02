import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Compact current market status derived from active, closed, accepting_orders and end_date */
export const MarketStatus = {
  Tradable: "tradable",
  Open: "open",
  Resolved: "resolved",
  Inactive: "inactive",
  Expired: "expired",
} as const;
export type MarketStatus = (typeof MarketStatus)[keyof typeof MarketStatus] | (string & {});

export const marketStatusSchema: EnumSchema<MarketStatus> = s.enumOf<MarketStatus>(MarketStatus);
