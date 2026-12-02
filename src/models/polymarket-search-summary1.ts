import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { buzzScoreInternalSchema, buzzScoreSchema, type BuzzScore } from "./unions/buzz-score.js";
import {
  sentimentScore5InternalSchema,
  sentimentScore5Schema,
  type SentimentScore5,
} from "./unions/sentiment-score5.js";
import { trend11Schema, type Trend11 } from "./unions/trend11.js";

/** Last-7-days Polymarket summary for this asset */
export type PolymarketSearchSummary1 = {
  /** Trade count in the last 7 UTC calendar days */
  tradeCount: number;
  /** Buzz score over the last 7 UTC calendar days */
  buzzScore: BuzzScore;
  /**
   * Flow momentum over the current 3 UTC days vs previous 3 UTC days using trades, volume, market
   * breadth and liquidity; not price movement. For `from`/`to`, anchors at `to` (or now when `to`
   * is today).
   */
  trend?: Trend11;
  /** Orderbook-aware implied sentiment over the last 7 UTC calendar days */
  sentimentScore?: SentimentScore5;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const polymarketSearchSummary1Properties: s.Shape<PolymarketSearchSummary1> = {
  tradeCount: s.int(),
  buzzScore: buzzScoreInternalSchema,
  trend: s.optional(s.lazy(() => trend11Schema)),
  sentimentScore: s.optional(s.lazy(() => sentimentScore5InternalSchema)),
  _keysMap: {
    tradeCount: "trade_count",
    buzzScore: "buzz_score",
    sentimentScore: "sentiment_score",
  },
};

export const polymarketSearchSummary1InternalSchema: Schema<PolymarketSearchSummary1> =
  s.object<PolymarketSearchSummary1>(polymarketSearchSummary1Properties, { additionalProperties: s.json() });

export const polymarketSearchSummary1Schema: Schema<PolymarketSearchSummary1> = s.lazySchema(() =>
  s.object<PolymarketSearchSummary1>(
    {
      ...polymarketSearchSummary1Properties,
      tradeCount: s.int().check(s.gte(0)),
      buzzScore: buzzScoreSchema,
      sentimentScore: s.optional(s.lazy(() => sentimentScore5Schema)),
    },
    { additionalProperties: s.json() },
  ),
);
