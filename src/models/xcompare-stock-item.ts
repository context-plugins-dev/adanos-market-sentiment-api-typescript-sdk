import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bearishPctInternalSchema, bearishPctSchema, type BearishPct } from "./unions/bearish-pct.js";
import { bullishPctInternalSchema, bullishPctSchema, type BullishPct } from "./unions/bullish-pct.js";
import { buzzScoreInternalSchema, buzzScoreSchema, type BuzzScore } from "./unions/buzz-score.js";
import { companyNameSchema, type CompanyName } from "./unions/company-name.js";
import {
  sentimentScoreInternalSchema,
  sentimentScoreSchema,
  type SentimentScore,
} from "./unions/sentiment-score.js";
import {
  trend2AdanosFinanceSentimentApiSchema,
  type Trend2AdanosFinanceSentimentApi,
} from "./unions/trend2-adanos-finance-sentiment-api.js";

/** Individual stock in X/Twitter comparison. */
export type XCompareStockItem = {
  /** Stock ticker symbol */
  ticker: string;
  /** Company name */
  companyName?: CompanyName;
  /** Aggregated Buzz Score (0-100) from X mentions */
  buzzScore: BuzzScore;
  /**
   * Activity momentum over the current 3 UTC days vs previous 3 UTC days, not price movement. Null
   * when no qualifying X data exists.
   */
  trend?: Trend2AdanosFinanceSentimentApi;
  /** Total tweet mentions */
  mentions: number;
  /** Number of unique tweets mentioning this ticker (distinct tweet_id) */
  uniqueTweets: number;
  /** Average sentiment score from tweet analysis (-1 to +1) */
  sentimentScore?: SentimentScore;
  /** Percentage of bullish tweet mentions */
  bullishPct?: BullishPct;
  /** Percentage of bearish tweet mentions */
  bearishPct?: BearishPct;
  /** Total likes across all tweet mentions */
  totalUpvotes: number;
  /**
   * Daily buzz history (oldest to newest). Length follows the resolved period, with a minimum of 7
   * values when data exists. Closed historical windows end at `to`. Empty when no qualifying data
   * exists.
   */
  trendHistory?: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const xCompareStockItemProperties: s.Shape<XCompareStockItem> = {
  ticker: s.string(),
  companyName: s.optional(s.lazy(() => companyNameSchema)),
  buzzScore: buzzScoreInternalSchema,
  trend: s.optional(s.lazy(() => trend2AdanosFinanceSentimentApiSchema)),
  mentions: s.int(),
  uniqueTweets: s.int(),
  sentimentScore: s.optional(s.lazy(() => sentimentScoreInternalSchema)),
  bullishPct: s.optional(s.lazy(() => bullishPctInternalSchema)),
  bearishPct: s.optional(s.lazy(() => bearishPctInternalSchema)),
  totalUpvotes: s.int(),
  trendHistory: s.optional(s.array(s.float64())),
  _keysMap: {
    companyName: "company_name",
    buzzScore: "buzz_score",
    uniqueTweets: "unique_tweets",
    sentimentScore: "sentiment_score",
    bullishPct: "bullish_pct",
    bearishPct: "bearish_pct",
    totalUpvotes: "total_upvotes",
    trendHistory: "trend_history",
  },
};

export const xCompareStockItemInternalSchema: Schema<XCompareStockItem> = s.object<XCompareStockItem>(
  xCompareStockItemProperties,
  { additionalProperties: s.json() },
);

export const xCompareStockItemSchema: Schema<XCompareStockItem> = s.lazySchema(() =>
  s.object<XCompareStockItem>(
    {
      ...xCompareStockItemProperties,
      buzzScore: buzzScoreSchema,
      mentions: s.int().check(s.gte(0)),
      uniqueTweets: s.int().check(s.gte(0)),
      sentimentScore: s.optional(s.lazy(() => sentimentScoreSchema)),
      bullishPct: s.optional(s.lazy(() => bullishPctSchema)),
      bearishPct: s.optional(s.lazy(() => bearishPctSchema)),
      totalUpvotes: s.int().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
