import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  xDailyTrendItemInternalSchema,
  xDailyTrendItemSchema,
  type XDailyTrendItem,
} from "../xdaily-trend-item.js";

/** Daily mention breakdown for the selected period */
export type DailyTrendAdanosMarketSentimentApiDocumentationXTwitterStocks = XDailyTrendItem[];

export const dailyTrendAdanosMarketSentimentApiDocumentationXTwitterStocksInternalSchema: Schema<DailyTrendAdanosMarketSentimentApiDocumentationXTwitterStocks> =
  s.of<DailyTrendAdanosMarketSentimentApiDocumentationXTwitterStocks>(
    s.union([s.array(s.lazy(() => xDailyTrendItemInternalSchema))]),
  );

export const dailyTrendAdanosMarketSentimentApiDocumentationXTwitterStocksSchema: Schema<DailyTrendAdanosMarketSentimentApiDocumentationXTwitterStocks> =
  s.lazySchema(() =>
    s.of<DailyTrendAdanosMarketSentimentApiDocumentationXTwitterStocks>(
      s.union([s.array(s.lazy(() => xDailyTrendItemSchema))]),
    ),
  );
