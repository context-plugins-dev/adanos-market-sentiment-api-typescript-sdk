import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Deprecated. Outcome-aware bearish market count retained for v1 compatibility; prefer bearish_pct
 * with trade_count and market_count for public analysis.
 */
export type NegativeCountAdanosMarketSentimentApiDocumentationPolymarketStocks = number;

export const negativeCountAdanosMarketSentimentApiDocumentationPolymarketStocksInternalSchema: Schema<NegativeCountAdanosMarketSentimentApiDocumentationPolymarketStocks> =
  s.of<NegativeCountAdanosMarketSentimentApiDocumentationPolymarketStocks>(s.union([s.int()]));

export const negativeCountAdanosMarketSentimentApiDocumentationPolymarketStocksSchema: Schema<NegativeCountAdanosMarketSentimentApiDocumentationPolymarketStocks> =
  s.lazySchema(() =>
    s.of<NegativeCountAdanosMarketSentimentApiDocumentationPolymarketStocks>(
      s.union([s.int().check(s.gte(0))]),
    ),
  );
