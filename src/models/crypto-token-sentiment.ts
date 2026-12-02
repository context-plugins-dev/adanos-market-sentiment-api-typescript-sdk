import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bearishPctInternalSchema, bearishPctSchema, type BearishPct } from "./unions/bearish-pct.js";
import { bullishPctInternalSchema, bullishPctSchema, type BullishPct } from "./unions/bullish-pct.js";
import { buzzScoreInternalSchema, buzzScoreSchema, type BuzzScore } from "./unions/buzz-score.js";
import {
  dailyTrendAdanosMarketSentimentApiDocumentationRedditCryptoApiInternalSchema,
  dailyTrendAdanosMarketSentimentApiDocumentationRedditCryptoApiSchema,
  type DailyTrendAdanosMarketSentimentApiDocumentationRedditCryptoApi,
} from "./unions/daily-trend-adanos-market-sentiment-api-documentation-reddit-crypto-api.js";
import { mentionsSchema, type Mentions } from "./unions/mentions.js";
import { nameSchema, type Name } from "./unions/name.js";
import { negativeCountSchema, type NegativeCount } from "./unions/negative-count.js";
import { neutralCountSchema, type NeutralCount } from "./unions/neutral-count.js";
import { periodDaysSchema, type PeriodDays } from "./unions/period-days.js";
import { positiveCountSchema, type PositiveCount } from "./unions/positive-count.js";
import {
  sentimentScoreInternalSchema,
  sentimentScoreSchema,
  type SentimentScore,
} from "./unions/sentiment-score.js";
import { subredditCountSchema, type SubredditCount } from "./unions/subreddit-count.js";
import {
  topMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApiInternalSchema,
  topMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApiSchema,
  type TopMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApi,
} from "./unions/top-mentions-adanos-market-sentiment-api-documentation-reddit-crypto-api.js";
import {
  topSubredditsInternalSchema,
  topSubredditsSchema,
  type TopSubreddits,
} from "./unions/top-subreddits.js";
import { totalUpvotesSchema, type TotalUpvotes } from "./unions/total-upvotes.js";
import {
  trend2AdanosFinanceSentimentApiSchema,
  type Trend2AdanosFinanceSentimentApi,
} from "./unions/trend2-adanos-finance-sentiment-api.js";
import { uniquePostsSchema, type UniquePosts } from "./unions/unique-posts.js";

/** Detailed Reddit sentiment for a single crypto symbol. */
export type CryptoTokenSentiment = {
  /** Token symbol */
  symbol: string;
  /** Token name */
  name?: Name;
  /**
   * Legacy v1 data-availability flag. `true` means this service has qualifying data for this
   * asset/window. `false` means the asset is supported, but this service has no qualifying data for
   * the requested window. Planned for removal in v2.
   *
   * @deprecated
   */
  found: boolean;
  /** Buzz score */
  buzzScore?: BuzzScore;
  /** Attributed mentions in the selected period, including inherited thread-context mentions */
  mentions?: Mentions;
  /** Average sentiment */
  sentimentScore?: SentimentScore;
  /**
   * Deprecated. Prefer bullish_pct with mentions for public analysis; retained for v1
   * compatibility.
   *
   * @deprecated
   */
  positiveCount?: PositiveCount;
  /**
   * Deprecated. Prefer bearish_pct with mentions for public analysis; retained for v1
   * compatibility.
   *
   * @deprecated
   */
  negativeCount?: NegativeCount;
  /**
   * Deprecated. Prefer bullish_pct, bearish_pct and mentions for public analysis; retained for v1
   * compatibility.
   *
   * @deprecated
   */
  neutralCount?: NeutralCount;
  /** Net upvotes (Reddit score) across attributed mentions; negative when downvotes prevail */
  totalUpvotes?: TotalUpvotes;
  /** Distinct post count */
  uniquePosts?: UniquePosts;
  /** Distinct subreddit count */
  subredditCount?: SubredditCount;
  /**
   * Activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, upvotes
   * and subreddit breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to`
   * is today).
   */
  trend?: Trend2AdanosFinanceSentimentApi;
  /** Bullish mention percentage */
  bullishPct?: BullishPct;
  /** Bearish mention percentage */
  bearishPct?: BearishPct;
  /** Analysis period in days */
  periodDays?: PeriodDays;
  /** Top subreddits by mentions */
  topSubreddits?: TopSubreddits;
  /** Daily attributed mention breakdown for the selected period, with sentiment and buzz_score */
  dailyTrend?: DailyTrendAdanosMarketSentimentApiDocumentationRedditCryptoApi;
  /** Top explicit mentions from the selected period, ranked by engagement */
  topMentions?: TopMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const cryptoTokenSentimentProperties: s.Shape<CryptoTokenSentiment> = {
  symbol: s.string(),
  name: s.optional(s.lazy(() => nameSchema)),
  found: s.boolean(),
  buzzScore: s.optional(s.lazy(() => buzzScoreInternalSchema)),
  mentions: s.optional(s.lazy(() => mentionsSchema)),
  sentimentScore: s.optional(s.lazy(() => sentimentScoreInternalSchema)),
  positiveCount: s.optional(s.lazy(() => positiveCountSchema)),
  negativeCount: s.optional(s.lazy(() => negativeCountSchema)),
  neutralCount: s.optional(s.lazy(() => neutralCountSchema)),
  totalUpvotes: s.optional(s.lazy(() => totalUpvotesSchema)),
  uniquePosts: s.optional(s.lazy(() => uniquePostsSchema)),
  subredditCount: s.optional(s.lazy(() => subredditCountSchema)),
  trend: s.optional(s.lazy(() => trend2AdanosFinanceSentimentApiSchema)),
  bullishPct: s.optional(s.lazy(() => bullishPctInternalSchema)),
  bearishPct: s.optional(s.lazy(() => bearishPctInternalSchema)),
  periodDays: s.optional(s.lazy(() => periodDaysSchema)),
  topSubreddits: s.optional(s.lazy(() => topSubredditsInternalSchema)),
  dailyTrend: s.optional(
    s.lazy(() => dailyTrendAdanosMarketSentimentApiDocumentationRedditCryptoApiInternalSchema),
  ),
  topMentions: s.optional(
    s.lazy(() => topMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApiInternalSchema),
  ),
  _keysMap: {
    buzzScore: "buzz_score",
    sentimentScore: "sentiment_score",
    positiveCount: "positive_count",
    negativeCount: "negative_count",
    neutralCount: "neutral_count",
    totalUpvotes: "total_upvotes",
    uniquePosts: "unique_posts",
    subredditCount: "subreddit_count",
    bullishPct: "bullish_pct",
    bearishPct: "bearish_pct",
    periodDays: "period_days",
    topSubreddits: "top_subreddits",
    dailyTrend: "daily_trend",
    topMentions: "top_mentions",
  },
};

export const cryptoTokenSentimentInternalSchema: Schema<CryptoTokenSentiment> =
  s.object<CryptoTokenSentiment>(cryptoTokenSentimentProperties, { additionalProperties: s.json() });

export const cryptoTokenSentimentSchema: Schema<CryptoTokenSentiment> = s.lazySchema(() =>
  s.object<CryptoTokenSentiment>(
    {
      ...cryptoTokenSentimentProperties,
      buzzScore: s.optional(s.lazy(() => buzzScoreSchema)),
      sentimentScore: s.optional(s.lazy(() => sentimentScoreSchema)),
      bullishPct: s.optional(s.lazy(() => bullishPctSchema)),
      bearishPct: s.optional(s.lazy(() => bearishPctSchema)),
      topSubreddits: s.optional(s.lazy(() => topSubredditsSchema)),
      dailyTrend: s.optional(
        s.lazy(() => dailyTrendAdanosMarketSentimentApiDocumentationRedditCryptoApiSchema),
      ),
      topMentions: s.optional(
        s.lazy(() => topMentionsAdanosMarketSentimentApiDocumentationRedditCryptoApiSchema),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
