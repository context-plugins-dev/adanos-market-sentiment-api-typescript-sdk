import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** UTC-day trade count from the selected in-period snapshot */
export type TradeCountPolymarketTopMention = number;

export const tradeCountPolymarketTopMentionInternalSchema: Schema<TradeCountPolymarketTopMention> =
  s.of<TradeCountPolymarketTopMention>(s.union([s.int()]));

export const tradeCountPolymarketTopMentionSchema: Schema<TradeCountPolymarketTopMention> = s.lazySchema(() =>
  s.of<TradeCountPolymarketTopMention>(s.union([s.int().check(s.gte(0))])),
);
