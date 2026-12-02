import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Deprecated. Outcome-aware bullish market count retained for v1 compatibility; prefer bullish_pct
 * with trade_count and market_count for public analysis.
 */
export type PositiveCountAdanosMarketSentimentApiDocumentationPolymarketStocks = number;

export const positiveCountAdanosMarketSentimentApiDocumentationPolymarketStocksInternalSchema: Schema<PositiveCountAdanosMarketSentimentApiDocumentationPolymarketStocks> =
  s.of<PositiveCountAdanosMarketSentimentApiDocumentationPolymarketStocks>(s.union([s.int()]));

export const positiveCountAdanosMarketSentimentApiDocumentationPolymarketStocksSchema: Schema<PositiveCountAdanosMarketSentimentApiDocumentationPolymarketStocks> =
  s.lazySchema(() =>
    s.of<PositiveCountAdanosMarketSentimentApiDocumentationPolymarketStocks>(
      s.union([s.int().check(s.gte(0))]),
    ),
  );
