import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Deprecated. Outcome-aware neutral/unclassified market count retained for v1 compatibility; prefer
 * bullish_pct, bearish_pct, trade_count and market_count for public analysis.
 */
export type NeutralCountAdanosMarketSentimentApiDocumentationPolymarketStocks = number;

export const neutralCountAdanosMarketSentimentApiDocumentationPolymarketStocksInternalSchema: Schema<NeutralCountAdanosMarketSentimentApiDocumentationPolymarketStocks> =
  s.of<NeutralCountAdanosMarketSentimentApiDocumentationPolymarketStocks>(s.union([s.int()]));

export const neutralCountAdanosMarketSentimentApiDocumentationPolymarketStocksSchema: Schema<NeutralCountAdanosMarketSentimentApiDocumentationPolymarketStocks> =
  s.lazySchema(() =>
    s.of<NeutralCountAdanosMarketSentimentApiDocumentationPolymarketStocks>(
      s.union([s.int().check(s.gte(0))]),
    ),
  );
