import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  buzzScorePolymarketSearchSummaryInternalSchema,
  buzzScorePolymarketSearchSummarySchema,
  type BuzzScorePolymarketSearchSummary,
} from "./unions/buzz-score-polymarket-search-summary.js";
import {
  sentimentScorePolymarketSearchSummaryInternalSchema,
  sentimentScorePolymarketSearchSummarySchema,
  type SentimentScorePolymarketSearchSummary,
} from "./unions/sentiment-score-polymarket-search-summary.js";
import {
  trendPolymarketStockDetailResponseSchema,
  type TrendPolymarketStockDetailResponse,
} from "./unions/trend-polymarket-stock-detail-response.js";

/** Compact last-7-days summary attached to Polymarket search results. */
export type PolymarketSearchSummary = {
  /** Trade count in the last 7 UTC calendar days */
  tradeCount: number;
  /** Buzz score over the last 7 UTC calendar days */
  buzzScore: BuzzScorePolymarketSearchSummary;
  /**
   * Flow momentum over the current 3 UTC days vs previous 3 UTC days using trades, volume, market
   * breadth and liquidity; not price movement. For `from`/`to`, anchors at `to` (or now when `to`
   * is today).
   */
  trend?: TrendPolymarketStockDetailResponse;
  /** Orderbook-aware implied sentiment over the last 7 UTC calendar days */
  sentimentScore?: SentimentScorePolymarketSearchSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const polymarketSearchSummaryProperties: s.Shape<PolymarketSearchSummary> = {
  tradeCount: s.int(),
  buzzScore: buzzScorePolymarketSearchSummaryInternalSchema,
  trend: s.optional(s.lazy(() => trendPolymarketStockDetailResponseSchema)),
  sentimentScore: s.optional(s.lazy(() => sentimentScorePolymarketSearchSummaryInternalSchema)),
  _keysMap: {
    tradeCount: "trade_count",
    buzzScore: "buzz_score",
    sentimentScore: "sentiment_score",
  },
};

export const polymarketSearchSummaryInternalSchema: Schema<PolymarketSearchSummary> =
  s.object<PolymarketSearchSummary>(polymarketSearchSummaryProperties, { additionalProperties: s.json() });

export const polymarketSearchSummarySchema: Schema<PolymarketSearchSummary> = s.lazySchema(() =>
  s.object<PolymarketSearchSummary>(
    {
      ...polymarketSearchSummaryProperties,
      tradeCount: s.int().check(s.gte(0)),
      buzzScore: buzzScorePolymarketSearchSummarySchema,
      sentimentScore: s.optional(s.lazy(() => sentimentScorePolymarketSearchSummarySchema)),
    },
    { additionalProperties: s.json() },
  ),
);
