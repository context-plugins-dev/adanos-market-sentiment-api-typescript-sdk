import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { buzzScore6InternalSchema, buzzScore6Schema, type BuzzScore6 } from "./unions/buzz-score6.js";
import {
  sentimentScore8InternalSchema,
  sentimentScore8Schema,
  type SentimentScore8,
} from "./unions/sentiment-score8.js";
import {
  trend2AdanosFinanceSentimentApiSchema,
  type Trend2AdanosFinanceSentimentApi,
} from "./unions/trend2-adanos-finance-sentiment-api.js";

/** Compact last-7-days summary attached to crypto search results. */
export type CryptoSearchSummary = {
  /**
   * Attributed mentions in the last 7 UTC calendar days, including inherited thread-context
   * mentions
   */
  mentions: number;
  /** Buzz score over the last 7 UTC calendar days */
  buzzScore: BuzzScore6;
  /**
   * Activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, upvotes
   * and subreddit breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to`
   * is today).
   */
  trend?: Trend2AdanosFinanceSentimentApi;
  /** Average sentiment score over the last 7 UTC calendar days */
  sentimentScore?: SentimentScore8;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const cryptoSearchSummaryProperties: s.Shape<CryptoSearchSummary> = {
  mentions: s.int(),
  buzzScore: buzzScore6InternalSchema,
  trend: s.optional(s.lazy(() => trend2AdanosFinanceSentimentApiSchema)),
  sentimentScore: s.optional(s.lazy(() => sentimentScore8InternalSchema)),
  _keysMap: {
    buzzScore: "buzz_score",
    sentimentScore: "sentiment_score",
  },
};

export const cryptoSearchSummaryInternalSchema: Schema<CryptoSearchSummary> = s.object<CryptoSearchSummary>(
  cryptoSearchSummaryProperties,
  { additionalProperties: s.json() },
);

export const cryptoSearchSummarySchema: Schema<CryptoSearchSummary> = s.lazySchema(() =>
  s.object<CryptoSearchSummary>(
    {
      ...cryptoSearchSummaryProperties,
      mentions: s.int().check(s.gte(0)),
      buzzScore: buzzScore6Schema,
      sentimentScore: s.optional(s.lazy(() => sentimentScore8Schema)),
    },
    { additionalProperties: s.json() },
  ),
);
