import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bearishPctNewsCompareStockItemInternalSchema,
  bearishPctNewsCompareStockItemSchema,
  type BearishPctNewsCompareStockItem,
} from "./unions/bearish-pct-news-compare-stock-item.js";
import {
  bullishPctNewsCompareStockItemInternalSchema,
  bullishPctNewsCompareStockItemSchema,
  type BullishPctNewsCompareStockItem,
} from "./unions/bullish-pct-news-compare-stock-item.js";
import {
  buzzScoreNewsCompareStockItemInternalSchema,
  buzzScoreNewsCompareStockItemSchema,
  type BuzzScoreNewsCompareStockItem,
} from "./unions/buzz-score-news-compare-stock-item.js";
import { companyNameSchema, type CompanyName } from "./unions/company-name.js";
import {
  sentimentScoreNewsCompareStockItemInternalSchema,
  sentimentScoreNewsCompareStockItemSchema,
  type SentimentScoreNewsCompareStockItem,
} from "./unions/sentiment-score-news-compare-stock-item.js";
import {
  trendNewsCompareStockItemSchema,
  type TrendNewsCompareStockItem,
} from "./unions/trend-news-compare-stock-item.js";

/** Individual stock in news comparison. */
export type NewsCompareStockItem = {
  /** Stock ticker symbol */
  ticker: string;
  /** Company or fund name from resolved instrument metadata or the Legacy reference */
  companyName?: CompanyName;
  /** Buzz Score (0-100). Asymptotic scaling above 50. */
  buzzScore: BuzzScoreNewsCompareStockItem;
  /**
   * Activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions/articles
   * and source breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is
   * today). Null when no qualifying news data exists.
   */
  trend?: TrendNewsCompareStockItem;
  /** Total mentions in period */
  mentions: number;
  /** Number of distinct news sources with mentions in period */
  sourceCount: number;
  /** Average sentiment (-1 to +1, null if no mentions) */
  sentimentScore?: SentimentScoreNewsCompareStockItem;
  /** Percentage of bullish mentions */
  bullishPct?: BullishPctNewsCompareStockItem;
  /** Percentage of bearish mentions */
  bearishPct?: BearishPctNewsCompareStockItem;
  /**
   * Daily buzz scores (oldest→newest). Length follows the resolved period, with a minimum of 7
   * values when data exists. Empty when no qualifying data exists.
   */
  trendHistory?: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const newsCompareStockItemProperties: s.Shape<NewsCompareStockItem> = {
  ticker: s.string(),
  companyName: s.optional(s.lazy(() => companyNameSchema)),
  buzzScore: buzzScoreNewsCompareStockItemInternalSchema,
  trend: s.optional(s.lazy(() => trendNewsCompareStockItemSchema)),
  mentions: s.int(),
  sourceCount: s.int(),
  sentimentScore: s.optional(s.lazy(() => sentimentScoreNewsCompareStockItemInternalSchema)),
  bullishPct: s.optional(s.lazy(() => bullishPctNewsCompareStockItemInternalSchema)),
  bearishPct: s.optional(s.lazy(() => bearishPctNewsCompareStockItemInternalSchema)),
  trendHistory: s.optional(s.array(s.float64())),
  _keysMap: {
    companyName: "company_name",
    buzzScore: "buzz_score",
    sourceCount: "source_count",
    sentimentScore: "sentiment_score",
    bullishPct: "bullish_pct",
    bearishPct: "bearish_pct",
    trendHistory: "trend_history",
  },
};

export const newsCompareStockItemInternalSchema: Schema<NewsCompareStockItem> =
  s.object<NewsCompareStockItem>(newsCompareStockItemProperties, { additionalProperties: s.json() });

export const newsCompareStockItemSchema: Schema<NewsCompareStockItem> = s.lazySchema(() =>
  s.object<NewsCompareStockItem>(
    {
      ...newsCompareStockItemProperties,
      buzzScore: buzzScoreNewsCompareStockItemSchema,
      sentimentScore: s.optional(s.lazy(() => sentimentScoreNewsCompareStockItemSchema)),
      bullishPct: s.optional(s.lazy(() => bullishPctNewsCompareStockItemSchema)),
      bearishPct: s.optional(s.lazy(() => bearishPctNewsCompareStockItemSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
