import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  cryptoDailyTrendItemInternalSchema,
  cryptoDailyTrendItemSchema,
  type CryptoDailyTrendItem,
} from "../crypto-daily-trend-item.js";

/** Daily attributed mention breakdown for the selected period, with sentiment and buzz_score */
export type DailyTrendAdanosMarketSentimentApiDocumentationRedditCryptoApi = CryptoDailyTrendItem[];

export const dailyTrendAdanosMarketSentimentApiDocumentationRedditCryptoApiInternalSchema: Schema<DailyTrendAdanosMarketSentimentApiDocumentationRedditCryptoApi> =
  s.of<DailyTrendAdanosMarketSentimentApiDocumentationRedditCryptoApi>(
    s.union([s.array(s.lazy(() => cryptoDailyTrendItemInternalSchema))]),
  );

export const dailyTrendAdanosMarketSentimentApiDocumentationRedditCryptoApiSchema: Schema<DailyTrendAdanosMarketSentimentApiDocumentationRedditCryptoApi> =
  s.lazySchema(() =>
    s.of<DailyTrendAdanosMarketSentimentApiDocumentationRedditCryptoApi>(
      s.union([s.array(s.lazy(() => cryptoDailyTrendItemSchema))]),
    ),
  );
