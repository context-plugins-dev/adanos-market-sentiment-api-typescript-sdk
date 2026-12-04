import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bearishPctCryptoCompareTokenItemInternalSchema,
  bearishPctCryptoCompareTokenItemSchema,
  type BearishPctCryptoCompareTokenItem,
} from "./unions/bearish-pct-crypto-compare-token-item.js";
import {
  bullishPctCryptoCompareTokenItemInternalSchema,
  bullishPctCryptoCompareTokenItemSchema,
  type BullishPctCryptoCompareTokenItem,
} from "./unions/bullish-pct-crypto-compare-token-item.js";
import {
  buzzScoreCryptoCompareTokenItemInternalSchema,
  buzzScoreCryptoCompareTokenItemSchema,
  type BuzzScoreCryptoCompareTokenItem,
} from "./unions/buzz-score-crypto-compare-token-item.js";
import {
  nameCryptoCompareTokenItemSchema,
  type NameCryptoCompareTokenItem,
} from "./unions/name-crypto-compare-token-item.js";
import {
  sentimentScoreCryptoCompareTokenItemInternalSchema,
  sentimentScoreCryptoCompareTokenItemSchema,
  type SentimentScoreCryptoCompareTokenItem,
} from "./unions/sentiment-score-crypto-compare-token-item.js";
import {
  trendCryptoCompareTokenItemSchema,
  type TrendCryptoCompareTokenItem,
} from "./unions/trend-crypto-compare-token-item.js";

/** Individual crypto token in a compare response. */
export type CryptoCompareTokenItem = {
  symbol: string;
  name?: NameCryptoCompareTokenItem;
  buzzScore: BuzzScoreCryptoCompareTokenItem;
  /**
   * Activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, upvotes
   * and subreddit breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to`
   * is today). Null when no qualifying data exists.
   */
  trend?: TrendCryptoCompareTokenItem;
  /** Attributed mentions in the selected period, including inherited thread-context mentions */
  mentions: number;
  /** Unique Reddit post count */
  uniquePosts: number;
  /** Unique subreddit count */
  subredditCount: number;
  sentimentScore?: SentimentScoreCryptoCompareTokenItem;
  bullishPct?: BullishPctCryptoCompareTokenItem;
  bearishPct?: BearishPctCryptoCompareTokenItem;
  /** Net upvotes (Reddit score) across attributed mentions; negative when downvotes prevail */
  totalUpvotes: number;
  /**
   * Daily buzz scores (oldest to newest). Length follows the resolved period, with a minimum of 7
   * values when data exists. Empty when no qualifying data exists.
   */
  trendHistory?: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const cryptoCompareTokenItemProperties: s.Shape<CryptoCompareTokenItem> = {
  symbol: s.string(),
  name: s.optional(s.lazy(() => nameCryptoCompareTokenItemSchema)),
  buzzScore: buzzScoreCryptoCompareTokenItemInternalSchema,
  trend: s.optional(s.lazy(() => trendCryptoCompareTokenItemSchema)),
  mentions: s.int(),
  uniquePosts: s.int(),
  subredditCount: s.int(),
  sentimentScore: s.optional(s.lazy(() => sentimentScoreCryptoCompareTokenItemInternalSchema)),
  bullishPct: s.optional(s.lazy(() => bullishPctCryptoCompareTokenItemInternalSchema)),
  bearishPct: s.optional(s.lazy(() => bearishPctCryptoCompareTokenItemInternalSchema)),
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

export const cryptoCompareTokenItemInternalSchema: Schema<CryptoCompareTokenItem> =
  s.object<CryptoCompareTokenItem>(cryptoCompareTokenItemProperties, { additionalProperties: s.json() });

export const cryptoCompareTokenItemSchema: Schema<CryptoCompareTokenItem> = s.lazySchema(() =>
  s.object<CryptoCompareTokenItem>(
    {
      ...cryptoCompareTokenItemProperties,
      buzzScore: buzzScoreCryptoCompareTokenItemSchema,
      sentimentScore: s.optional(s.lazy(() => sentimentScoreCryptoCompareTokenItemSchema)),
      bullishPct: s.optional(s.lazy(() => bullishPctCryptoCompareTokenItemSchema)),
      bearishPct: s.optional(s.lazy(() => bearishPctCryptoCompareTokenItemSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
