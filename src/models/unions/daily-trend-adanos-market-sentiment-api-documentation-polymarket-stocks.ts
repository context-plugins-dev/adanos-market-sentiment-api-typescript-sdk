import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  polymarketDailyTrendItemInternalSchema,
  polymarketDailyTrendItemSchema,
  type PolymarketDailyTrendItem,
} from "../polymarket-daily-trend-item.js";

/** Daily activity breakdown for the selected period */
export type DailyTrendAdanosMarketSentimentApiDocumentationPolymarketStocks = PolymarketDailyTrendItem[];

export const dailyTrendAdanosMarketSentimentApiDocumentationPolymarketStocksInternalSchema: Schema<DailyTrendAdanosMarketSentimentApiDocumentationPolymarketStocks> =
  s.of<DailyTrendAdanosMarketSentimentApiDocumentationPolymarketStocks>(
    s.union([s.array(s.lazy(() => polymarketDailyTrendItemInternalSchema))]),
  );

export const dailyTrendAdanosMarketSentimentApiDocumentationPolymarketStocksSchema: Schema<DailyTrendAdanosMarketSentimentApiDocumentationPolymarketStocks> =
  s.lazySchema(() =>
    s.of<DailyTrendAdanosMarketSentimentApiDocumentationPolymarketStocks>(
      s.union([s.array(s.lazy(() => polymarketDailyTrendItemSchema))]),
    ),
  );
