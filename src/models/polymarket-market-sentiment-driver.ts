import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  buzzScorePolymarketMarketSentimentDriverInternalSchema,
  buzzScorePolymarketMarketSentimentDriverSchema,
  type BuzzScorePolymarketMarketSentimentDriver,
} from "./unions/buzz-score-polymarket-market-sentiment-driver.js";
import {
  sentimentScorePolymarketMarketSentimentDriverInternalSchema,
  sentimentScorePolymarketMarketSentimentDriverSchema,
  type SentimentScorePolymarketMarketSentimentDriver,
} from "./unions/sentiment-score-polymarket-market-sentiment-driver.js";

/** Top asset contributing to the service-level Polymarket market sentiment. */
export type PolymarketMarketSentimentDriver = {
  /**
   * Instrument Graph key: the company key for a stock (AAPL, BNY), the product key for an ETF (EWG)
   */
  ticker: string;
  /** Trade count for this asset in the selected period */
  tradeCount: number;
  /** Asset buzz score in the selected period */
  buzzScore: BuzzScorePolymarketMarketSentimentDriver;
  /** Implied sentiment score for this asset in the selected period */
  sentimentScore?: SentimentScorePolymarketMarketSentimentDriver;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const polymarketMarketSentimentDriverProperties: s.Shape<PolymarketMarketSentimentDriver> = {
  ticker: s.string(),
  tradeCount: s.int(),
  buzzScore: buzzScorePolymarketMarketSentimentDriverInternalSchema,
  sentimentScore: s.optional(s.lazy(() => sentimentScorePolymarketMarketSentimentDriverInternalSchema)),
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
        buzzScore: buzzScorePolymarketMarketSentimentDriverSchema,
        sentimentScore: s.optional(s.lazy(() => sentimentScorePolymarketMarketSentimentDriverSchema)),
      },
      { additionalProperties: s.json() },
    ),
);
