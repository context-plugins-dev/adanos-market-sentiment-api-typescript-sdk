import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trend2Schema, type Trend2 } from "./trend2.js";
import { bearishPct1InternalSchema, bearishPct1Schema, type BearishPct1 } from "./unions/bearish-pct1.js";
import { bullishPct1InternalSchema, bullishPct1Schema, type BullishPct1 } from "./unions/bullish-pct1.js";
import { buzzScoreInternalSchema, buzzScoreSchema, type BuzzScore } from "./unions/buzz-score.js";
import {
  sentimentScore5InternalSchema,
  sentimentScore5Schema,
  type SentimentScore5,
} from "./unions/sentiment-score5.js";
import { totalUpvotesSchema, type TotalUpvotes } from "./unions/total-upvotes.js";

/** Trending country with aggregated buzz metrics from X/Twitter. */
export type XTrendingCountry = {
  /** Aggregated Buzz Score (0-100) from X mentions */
  buzzScore: BuzzScore;
  /**
   * Activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, likes and
   * author breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is
   * today).
   */
  trend: Trend2;
  /** Total tweet mentions */
  mentions: number;
  /** Number of unique tickers mentioned */
  uniqueTickers: number;
  /** Exact distinct author breadth across the selected UTC period */
  uniqueAuthors: number;
  /** Weighted average sentiment (-1 bearish to +1 bullish) */
  sentimentScore?: SentimentScore5;
  /** Percentage of bullish mentions */
  bullishPct?: BullishPct1;
  /** Percentage of bearish mentions */
  bearishPct?: BearishPct1;
  /** Total likes across all mentions */
  totalUpvotes?: TotalUpvotes;
  /**
   * Daily dimension buzz scores (oldest to newest). Length follows the resolved period, with a
   * minimum of 7 values. Every slot describes only its UTC calendar day. The live final value
   * describes today so far and can differ from period buzz_score. Closed historical windows end at
   * `to`. Historical author breadth is rebuilt from daily author_distribution where available and
   * may conservatively approximate exact cross-ticker author de-duplication.
   */
  trendHistory: number[];
  /** Top 5 tickers by mention count in this dimension */
  topTickers: string[];
  /** Country name */
  country: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const xTrendingCountryProperties: s.Shape<XTrendingCountry> = {
  buzzScore: buzzScoreInternalSchema,
  trend: trend2Schema,
  mentions: s.int(),
  uniqueTickers: s.int(),
  uniqueAuthors: s.int(),
  sentimentScore: s.optional(s.lazy(() => sentimentScore5InternalSchema)),
  bullishPct: s.optional(s.lazy(() => bullishPct1InternalSchema)),
  bearishPct: s.optional(s.lazy(() => bearishPct1InternalSchema)),
  totalUpvotes: s.optional(s.lazy(() => totalUpvotesSchema)),
  trendHistory: s.array(s.float64()),
  topTickers: s.array(s.string()),
  country: s.string(),
  _keysMap: {
    buzzScore: "buzz_score",
    uniqueTickers: "unique_tickers",
    uniqueAuthors: "unique_authors",
    sentimentScore: "sentiment_score",
    bullishPct: "bullish_pct",
    bearishPct: "bearish_pct",
    totalUpvotes: "total_upvotes",
    trendHistory: "trend_history",
    topTickers: "top_tickers",
  },
};

export const xTrendingCountryInternalSchema: Schema<XTrendingCountry> = s.object<XTrendingCountry>(
  xTrendingCountryProperties,
  { additionalProperties: s.json() },
);

export const xTrendingCountrySchema: Schema<XTrendingCountry> = s.lazySchema(() =>
  s.object<XTrendingCountry>(
    {
      ...xTrendingCountryProperties,
      buzzScore: buzzScoreSchema,
      sentimentScore: s.optional(s.lazy(() => sentimentScore5Schema)),
      bullishPct: s.optional(s.lazy(() => bullishPct1Schema)),
      bearishPct: s.optional(s.lazy(() => bearishPct1Schema)),
      topTickers: s.array(s.string()).check(s.maxLength(5)),
    },
    { additionalProperties: s.json() },
  ),
);
