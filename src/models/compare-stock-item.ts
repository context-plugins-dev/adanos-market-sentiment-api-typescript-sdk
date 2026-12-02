import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bearishPct1InternalSchema, bearishPct1Schema, type BearishPct1 } from "./unions/bearish-pct1.js";
import { bullishPct1InternalSchema, bullishPct1Schema, type BullishPct1 } from "./unions/bullish-pct1.js";
import { buzzScore3InternalSchema, buzzScore3Schema, type BuzzScore3 } from "./unions/buzz-score3.js";
import { companyNameSchema, type CompanyName } from "./unions/company-name.js";
import {
  sentimentScore4InternalSchema,
  sentimentScore4Schema,
  type SentimentScore4,
} from "./unions/sentiment-score4.js";
import { trend11Schema, type Trend11 } from "./unions/trend11.js";

/** Individual stock in comparison. */
export type CompareStockItem = {
  /** Stock ticker symbol */
  ticker: string;
  /** Company name */
  companyName?: CompanyName;
  /** Buzz Score (0-100). Asymptotic scaling above 50. */
  buzzScore: BuzzScore3;
  /**
   * Activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, upvotes
   * and subreddit breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to`
   * is today). Null when no qualifying Reddit data exists.
   */
  trend?: Trend11;
  /** Total attributed mentions in period, including inherited thread-context mentions */
  mentions: number;
  /** Number of unique posts in period */
  uniquePosts: number;
  /** Number of subreddits with mentions in period */
  subredditCount: number;
  /** Average sentiment (-1 to +1, null if no mentions) */
  sentimentScore?: SentimentScore4;
  /** Percentage of bullish mentions */
  bullishPct?: BullishPct1;
  /** Percentage of bearish mentions */
  bearishPct?: BearishPct1;
  /** Total upvotes from attributed mentions */
  totalUpvotes: number;
  /**
   * Daily buzz scores (oldest→newest). Length follows the resolved period, with a minimum of 7
   * values when data exists. Empty when no qualifying data exists.
   */
  trendHistory?: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const compareStockItemProperties: s.Shape<CompareStockItem> = {
  ticker: s.string(),
  companyName: s.optional(s.lazy(() => companyNameSchema)),
  buzzScore: buzzScore3InternalSchema,
  trend: s.optional(s.lazy(() => trend11Schema)),
  mentions: s.int(),
  uniquePosts: s.int(),
  subredditCount: s.int(),
  sentimentScore: s.optional(s.lazy(() => sentimentScore4InternalSchema)),
  bullishPct: s.optional(s.lazy(() => bullishPct1InternalSchema)),
  bearishPct: s.optional(s.lazy(() => bearishPct1InternalSchema)),
  totalUpvotes: s.int(),
  trendHistory: s.optional(s.array(s.float64())),
  _keysMap: {
    companyName: "company_name",
    buzzScore: "buzz_score",
    uniquePosts: "unique_posts",
    subredditCount: "subreddit_count",
    sentimentScore: "sentiment_score",
    bullishPct: "bullish_pct",
    bearishPct: "bearish_pct",
    totalUpvotes: "total_upvotes",
    trendHistory: "trend_history",
  },
};

export const compareStockItemInternalSchema: Schema<CompareStockItem> = s.object<CompareStockItem>(
  compareStockItemProperties,
  { additionalProperties: s.json() },
);

export const compareStockItemSchema: Schema<CompareStockItem> = s.lazySchema(() =>
  s.object<CompareStockItem>(
    {
      ...compareStockItemProperties,
      buzzScore: buzzScore3Schema,
      sentimentScore: s.optional(s.lazy(() => sentimentScore4Schema)),
      bullishPct: s.optional(s.lazy(() => bullishPct1Schema)),
      bearishPct: s.optional(s.lazy(() => bearishPct1Schema)),
    },
    { additionalProperties: s.json() },
  ),
);
