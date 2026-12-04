import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Compact market status for this representative item; snapshot-backed rows use current state,
 * historical daily examples use stored representative state
 */
export const MarketStatusPolymarketTopMention = {
  Tradable: "tradable",
  Open: "open",
  Resolved: "resolved",
  Inactive: "inactive",
  Expired: "expired",
} as const;
export type MarketStatusPolymarketTopMention =
  | (typeof MarketStatusPolymarketTopMention)[keyof typeof MarketStatusPolymarketTopMention]
  | (string & {});

export const marketStatusPolymarketTopMentionSchema: EnumSchema<MarketStatusPolymarketTopMention> =
  s.enumOf<MarketStatusPolymarketTopMention>(MarketStatusPolymarketTopMention);
