import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { buzzScore4InternalSchema, buzzScore4Schema, type BuzzScore4 } from "./unions/buzz-score4.js";
import {
  sentimentScore4InternalSchema,
  sentimentScore4Schema,
  type SentimentScore4,
} from "./unions/sentiment-score4.js";

/** Top asset contributing to the service-level Polymarket market sentiment. */
export type PolymarketMarketSentimentDriver = {
  /**
   * Instrument Graph key: the company key for a stock (AAPL, BNY), the product key for an ETF (EWG)
   */
  ticker: string;
  /** Trade count for this asset in the selected period */
  tradeCount: number;
  /** Asset buzz score in the selected period */
  buzzScore: BuzzScore4;
  /** Implied sentiment score for this asset in the selected period */
  sentimentScore?: SentimentScore4;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const polymarketMarketSentimentDriverProperties: s.Shape<PolymarketMarketSentimentDriver> = {
  ticker: s.string(),
  tradeCount: s.int(),
  buzzScore: buzzScore4InternalSchema,
  sentimentScore: s.optional(s.lazy(() => sentimentScore4InternalSchema)),
  _keysMap: {
    tradeCount: "trade_count",
    buzzScore: "buzz_score",
    sentimentScore: "sentiment_score",
  },
};

export const polymarketMarketSentimentDriverInternalSchema: Schema<PolymarketMarketSentimentDriver> =
  s.object<PolymarketMarketSentimentDriver>(polymarketMarketSentimentDriverProperties, {
    additionalProperties: s.json(),
  });

export const polymarketMarketSentimentDriverSchema: Schema<PolymarketMarketSentimentDriver> = s.lazySchema(
  () =>
    s.object<PolymarketMarketSentimentDriver>(
      {
        ...polymarketMarketSentimentDriverProperties,
        tradeCount: s.int().check(s.gte(0)),
        buzzScore: buzzScore4Schema,
        sentimentScore: s.optional(s.lazy(() => sentimentScore4Schema)),
      },
      { additionalProperties: s.json() },
    ),
);
