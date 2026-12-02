import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Compact market status for this representative item; snapshot-backed rows use current state,
 * historical daily examples use stored representative state
 */
export const MarketStatus1 = {
  Tradable: "tradable",
  Open: "open",
  Resolved: "resolved",
  Inactive: "inactive",
  Expired: "expired",
} as const;
export type MarketStatus1 = (typeof MarketStatus1)[keyof typeof MarketStatus1] | (string & {});

export const marketStatus1Schema: EnumSchema<MarketStatus1> = s.enumOf<MarketStatus1>(MarketStatus1);
