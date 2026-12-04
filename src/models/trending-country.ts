import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trendVariantHzabpcSchema, type TrendVariantHzabpc } from "./trend-variant-hzabpc.js";

/** Trending country with aggregated buzz metrics from Reddit. */
export type TrendingCountry = {
  /** Aggregated Buzz Score (0-100) */
  buzzScore: number;
  /**
   * Activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, upvotes
   * and subreddit breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to`
   * is today).
   */
  trend: TrendVariantHzabpc;
  /** Total attributed mentions, including inherited thread-context mentions */
  mentions: number;
  /** Number of unique tickers mentioned */
  uniqueTickers: number;
  /** Number of subreddits with mentions */
  subredditCount: number;
  /** Weighted average sentiment (-1 bearish to +1 bullish) */
  sentimentScore: number;
  /** Percentage of sentiment-labeled mentions that are bullish */
  bullishPct: number;
  /** Percentage of sentiment-labeled mentions that are bearish */
  bearishPct: number;
  /** Total upvotes across attributed mentions */
  totalUpvotes: number;
  /**
   * Daily dimension buzz scores (oldest to newest). Length follows the resolved period, with a
   * minimum of 7 values. Every slot describes only its UTC calendar day. The live final value
   * describes today so far and can differ from period buzz_score. Closed historical windows end at
   * `to`.
   */
  trendHistory: number[];
  /** Top 5 tickers by mentions */
  topTickers: string[];
  /** Country name */
  country: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const trendingCountryProperties: s.Shape<TrendingCountry> = {
  buzzScore: s.float64(),
  trend: trendVariantHzabpcSchema,
  mentions: s.int(),
  uniqueTickers: s.int(),
  subredditCount: s.int(),
  sentimentScore: s.float64(),
  bullishPct: s.int(),
  bearishPct: s.int(),
  totalUpvotes: s.int(),
  trendHistory: s.array(s.float64()),
  topTickers: s.array(s.string()),
  country: s.string(),
  _keysMap: {
    buzzScore: "buzz_score",
    uniqueTickers: "unique_tickers",
    subredditCount: "subreddit_count",
    sentimentScore: "sentiment_score",
    bullishPct: "bullish_pct",
    bearishPct: "bearish_pct",
    totalUpvotes: "total_upvotes",
    trendHistory: "trend_history",
    topTickers: "top_tickers",
  },
};

export const trendingCountryInternalSchema: Schema<TrendingCountry> = s.object<TrendingCountry>(
  trendingCountryProperties,
  { additionalProperties: s.json() },
);

export const trendingCountrySchema: Schema<TrendingCountry> = s.lazySchema(() =>
  s.object<TrendingCountry>(
    {
      ...trendingCountryProperties,
      buzzScore: s.float64().check(s.gte(0), s.lte(100)),
      sentimentScore: s.float64().check(s.gte(-1), s.lte(1)),
      bullishPct: s.int().check(s.gte(0), s.lte(100)),
      bearishPct: s.int().check(s.gte(0), s.lte(100)),
      topTickers: s.array(s.string()).check(s.maxLength(5)),
    },
    { additionalProperties: s.json() },
  ),
);
