import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Service-wide Polymarket heat score relative to the service's trailing 90-day baseline. Around 50
 * = normal activity, higher values = hotter-than-usual Polymarket activity.
 */
export type BuzzScorePolymarketMarketSentimentResponse = number;

export const buzzScorePolymarketMarketSentimentResponseInternalSchema: Schema<BuzzScorePolymarketMarketSentimentResponse> =
  s.of<BuzzScorePolymarketMarketSentimentResponse>(s.union([s.float64()]));

export const buzzScorePolymarketMarketSentimentResponseSchema: Schema<BuzzScorePolymarketMarketSentimentResponse> =
  s.lazySchema(() =>
    s.of<BuzzScorePolymarketMarketSentimentResponse>(s.union([s.float64().check(s.gte(0), s.lte(100))])),
  );
