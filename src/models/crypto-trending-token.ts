import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  trendCryptoTrendingTokenSchema,
  type TrendCryptoTrendingToken,
} from "./trend-crypto-trending-token.js";
import { nameSchema, type Name } from "./unions/name.js";

/** Trending crypto token summary. */
export type CryptoTrendingToken = {
  /** Token symbol */
  symbol: string;
  /** Token name */
  name?: Name;
  /** Buzz score (0-100) */
  buzzScore: number;
  /**
   * Activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, upvotes
   * and subreddit breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to`
   * is today).
   */
  trend: TrendCryptoTrendingToken;
  /** Attributed mention count, including inherited thread-context mentions */
  mentions: number;
  /** Unique Reddit post count */
  uniquePosts: number;
  /** Unique subreddit count */
  subredditCount: number;
  /** Average sentiment score */
  sentimentScore: number;
  /** Bullish mention percentage */
  bullishPct: number;
  /** Bearish mention percentage */
  bearishPct: number;
  /** Net upvotes (Reddit score) across attributed mentions; negative when downvotes prevail */
  totalUpvotes: number;
  /**
   * Daily buzz scores (oldest to newest). Length follows the resolved period, with a minimum of 7
   * values.
   */
  trendHistory?: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const cryptoTrendingTokenProperties: s.Shape<CryptoTrendingToken> = {
  symbol: s.string(),
  name: s.optional(s.lazy(() => nameSchema)),
  buzzScore: s.float64(),
  trend: trendCryptoTrendingTokenSchema,
  mentions: s.int(),
  uniquePosts: s.int(),
  subredditCount: s.int(),
  sentimentScore: s.float64(),
  bullishPct: s.int(),
  bearishPct: s.int(),
  totalUpvotes: s.int(),
  trendHistory: s.optional(s.array(s.float64())),
  _keysMap: {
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

export const cryptoTrendingTokenInternalSchema: Schema<CryptoTrendingToken> = s.object<CryptoTrendingToken>(
  cryptoTrendingTokenProperties,
  { additionalProperties: s.json() },
);

export const cryptoTrendingTokenSchema: Schema<CryptoTrendingToken> = s.lazySchema(() =>
  s.object<CryptoTrendingToken>(
    {
      ...cryptoTrendingTokenProperties,
      buzzScore: s.float64().check(s.gte(0), s.lte(100)),
      sentimentScore: s.float64().check(s.gte(-1), s.lte(1)),
      bullishPct: s.int().check(s.gte(0), s.lte(100)),
      bearishPct: s.int().check(s.gte(0), s.lte(100)),
    },
    { additionalProperties: s.json() },
  ),
);
