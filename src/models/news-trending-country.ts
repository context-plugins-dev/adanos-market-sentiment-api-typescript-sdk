import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trendVariantPaybivSchema, type TrendVariantPaybiv } from "./trend-variant-paybiv.js";

/** Trending country with aggregated buzz metrics from news. */
export type NewsTrendingCountry = {
  /** Aggregated Buzz Score (0-100) */
  buzzScore: number;
  /**
   * Activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions/articles
   * and source breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is
   * today).
   */
  trend: TrendVariantPaybiv;
  /** Total mentions */
  mentions: number;
  /** Number of unique tickers mentioned */
  uniqueTickers: number;
  /** Number of distinct news sources with mentions */
  sourceCount: number;
  /** Weighted average sentiment (-1 bearish to +1 bullish) */
  sentimentScore: number;
  /** Percentage of bullish mentions */
  bullishPct: number;
  /** Percentage of bearish mentions */
  bearishPct: number;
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

const newsTrendingCountryProperties: s.Shape<NewsTrendingCountry> = {
  buzzScore: s.float64(),
  trend: trendVariantPaybivSchema,
  mentions: s.int(),
  uniqueTickers: s.int(),
  sourceCount: s.int(),
  sentimentScore: s.float64(),
  bullishPct: s.int(),
  bearishPct: s.int(),
  trendHistory: s.array(s.float64()),
  topTickers: s.array(s.string()),
  country: s.string(),
  _keysMap: {
    buzzScore: "buzz_score",
    uniqueTickers: "unique_tickers",
    sourceCount: "source_count",
    sentimentScore: "sentiment_score",
    bullishPct: "bullish_pct",
    bearishPct: "bearish_pct",
    trendHistory: "trend_history",
    topTickers: "top_tickers",
  },
};

export const newsTrendingCountryInternalSchema: Schema<NewsTrendingCountry> = s.object<NewsTrendingCountry>(
  newsTrendingCountryProperties,
  { additionalProperties: s.json() },
);

export const newsTrendingCountrySchema: Schema<NewsTrendingCountry> = s.lazySchema(() =>
  s.object<NewsTrendingCountry>(
    {
      ...newsTrendingCountryProperties,
      buzzScore: s.float64().check(s.gte(0), s.lte(100)),
      sentimentScore: s.float64().check(s.gte(-1), s.lte(1)),
      bullishPct: s.int().check(s.gte(0), s.lte(100)),
      bearishPct: s.int().check(s.gte(0), s.lte(100)),
      topTickers: s.array(s.string()).check(s.maxLength(5)),
    },
    { additionalProperties: s.json() },
  ),
);
