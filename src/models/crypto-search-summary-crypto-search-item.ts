import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  buzzScoreCryptoSearchSummaryInternalSchema,
  buzzScoreCryptoSearchSummarySchema,
  type BuzzScoreCryptoSearchSummary,
} from "./unions/buzz-score-crypto-search-summary.js";
import {
  sentimentScoreCryptoSearchSummaryInternalSchema,
  sentimentScoreCryptoSearchSummarySchema,
  type SentimentScoreCryptoSearchSummary,
} from "./unions/sentiment-score-crypto-search-summary.js";
import {
  trendNewsSearchSummarySchema,
  type TrendNewsSearchSummary,
} from "./unions/trend-news-search-summary.js";

/** Last-7-days Reddit summary for this asset */
export type CryptoSearchSummaryCryptoSearchItem = {
  /**
   * Attributed mentions in the last 7 UTC calendar days, including inherited thread-context
   * mentions
   */
  mentions: number;
  /** Buzz score over the last 7 UTC calendar days */
  buzzScore: BuzzScoreCryptoSearchSummary;
  /**
   * Activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, upvotes
   * and subreddit breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to`
   * is today).
   */
  trend?: TrendNewsSearchSummary;
  /** Average sentiment score over the last 7 UTC calendar days */
  sentimentScore?: SentimentScoreCryptoSearchSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const cryptoSearchSummaryCryptoSearchItemProperties: s.Shape<CryptoSearchSummaryCryptoSearchItem> = {
  mentions: s.int(),
  buzzScore: buzzScoreCryptoSearchSummaryInternalSchema,
  trend: s.optional(s.lazy(() => trendNewsSearchSummarySchema)),
  sentimentScore: s.optional(s.lazy(() => sentimentScoreCryptoSearchSummaryInternalSchema)),
  _keysMap: {
    buzzScore: "buzz_score",
    sentimentScore: "sentiment_score",
  },
};

export const cryptoSearchSummaryCryptoSearchItemInternalSchema: Schema<CryptoSearchSummaryCryptoSearchItem> =
  s.object<CryptoSearchSummaryCryptoSearchItem>(cryptoSearchSummaryCryptoSearchItemProperties, {
    additionalProperties: s.json(),
  });

export const cryptoSearchSummaryCryptoSearchItemSchema: Schema<CryptoSearchSummaryCryptoSearchItem> =
  s.lazySchema(() =>
    s.object<CryptoSearchSummaryCryptoSearchItem>(
      {
        ...cryptoSearchSummaryCryptoSearchItemProperties,
        mentions: s.int().check(s.gte(0)),
        buzzScore: buzzScoreCryptoSearchSummarySchema,
        sentimentScore: s.optional(s.lazy(() => sentimentScoreCryptoSearchSummarySchema)),
      },
      { additionalProperties: s.json() },
    ),
  );
