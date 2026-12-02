import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bearishPct2InternalSchema, bearishPct2Schema, type BearishPct2 } from "./unions/bearish-pct2.js";
import { bullishPct2InternalSchema, bullishPct2Schema, type BullishPct2 } from "./unions/bullish-pct2.js";
import { buzzScore5InternalSchema, buzzScore5Schema, type BuzzScore5 } from "./unions/buzz-score5.js";
import { name1Schema, type Name1 } from "./unions/name1.js";
import {
  sentimentScore7InternalSchema,
  sentimentScore7Schema,
  type SentimentScore7,
} from "./unions/sentiment-score7.js";
import { trend21Schema, type Trend21 } from "./unions/trend21.js";

/** Individual crypto token in a compare response. */
export type CryptoCompareTokenItem = {
  symbol: string;
  name?: Name1;
  buzzScore: BuzzScore5;
  /**
   * Activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, upvotes
   * and subreddit breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to`
   * is today). Null when no qualifying data exists.
   */
  trend?: Trend21;
  /** Attributed mentions in the selected period, including inherited thread-context mentions */
  mentions: number;
  /** Unique Reddit post count */
  uniquePosts: number;
  /** Unique subreddit count */
  subredditCount: number;
  sentimentScore?: SentimentScore7;
  bullishPct?: BullishPct2;
  bearishPct?: BearishPct2;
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
  name: s.optional(s.lazy(() => name1Schema)),
  buzzScore: buzzScore5InternalSchema,
  trend: s.optional(s.lazy(() => trend21Schema)),
  mentions: s.int(),
  uniquePosts: s.int(),
  subredditCount: s.int(),
  sentimentScore: s.optional(s.lazy(() => sentimentScore7InternalSchema)),
  bullishPct: s.optional(s.lazy(() => bullishPct2InternalSchema)),
  bearishPct: s.optional(s.lazy(() => bearishPct2InternalSchema)),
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
      buzzScore: buzzScore5Schema,
      sentimentScore: s.optional(s.lazy(() => sentimentScore7Schema)),
      bullishPct: s.optional(s.lazy(() => bullishPct2Schema)),
      bearishPct: s.optional(s.lazy(() => bearishPct2Schema)),
    },
    { additionalProperties: s.json() },
  ),
);
