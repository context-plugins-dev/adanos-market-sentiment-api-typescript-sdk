import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { buzzScore4InternalSchema, buzzScore4Schema, type BuzzScore4 } from "./unions/buzz-score4.js";
import {
  sentimentScore5InternalSchema,
  sentimentScore5Schema,
  type SentimentScore5,
} from "./unions/sentiment-score5.js";
import {
  trend2AdanosFinanceSentimentApiSchema,
  type Trend2AdanosFinanceSentimentApi,
} from "./unions/trend2-adanos-finance-sentiment-api.js";

/** Compact last-7-days summary attached to stock search results. */
export type StockSearchSummary = {
  /**
   * Attributed mentions in the last 7 UTC calendar days, including inherited thread-context
   * mentions
   */
  mentions: number;
  /** Buzz score over the last 7 UTC calendar days */
  buzzScore: BuzzScore4;
  /**
   * Activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions, upvotes
   * and subreddit breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to`
   * is today).
   */
  trend?: Trend2AdanosFinanceSentimentApi;
  /** Average sentiment score over the last 7 UTC calendar days */
  sentimentScore?: SentimentScore5;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const stockSearchSummaryProperties: s.Shape<StockSearchSummary> = {
  mentions: s.int(),
  buzzScore: buzzScore4InternalSchema,
  trend: s.optional(s.lazy(() => trend2AdanosFinanceSentimentApiSchema)),
  sentimentScore: s.optional(s.lazy(() => sentimentScore5InternalSchema)),
  _keysMap: {
    buzzScore: "buzz_score",
    sentimentScore: "sentiment_score",
  },
};

export const stockSearchSummaryInternalSchema: Schema<StockSearchSummary> = s.object<StockSearchSummary>(
  stockSearchSummaryProperties,
  { additionalProperties: s.json() },
);

export const stockSearchSummarySchema: Schema<StockSearchSummary> = s.lazySchema(() =>
  s.object<StockSearchSummary>(
    {
      ...stockSearchSummaryProperties,
      mentions: s.int().check(s.gte(0)),
      buzzScore: buzzScore4Schema,
      sentimentScore: s.optional(s.lazy(() => sentimentScore5Schema)),
    },
    { additionalProperties: s.json() },
  ),
);
