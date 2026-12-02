import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Analysis period in days */
export type PeriodDaysAdanosMarketSentimentApiDocumentationPolymarketStocks = number;

export const periodDaysAdanosMarketSentimentApiDocumentationPolymarketStocksInternalSchema: Schema<PeriodDaysAdanosMarketSentimentApiDocumentationPolymarketStocks> =
  s.of<PeriodDaysAdanosMarketSentimentApiDocumentationPolymarketStocks>(s.union([s.int()]));

export const periodDaysAdanosMarketSentimentApiDocumentationPolymarketStocksSchema: Schema<PeriodDaysAdanosMarketSentimentApiDocumentationPolymarketStocks> =
  s.lazySchema(() =>
    s.of<PeriodDaysAdanosMarketSentimentApiDocumentationPolymarketStocks>(
      s.union([s.int().check(s.gte(1), s.lte(365))]),
    ),
  );
