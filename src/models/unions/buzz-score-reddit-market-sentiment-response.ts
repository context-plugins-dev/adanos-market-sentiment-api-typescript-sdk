import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Service-wide Reddit heat score relative to the service's trailing 90-day baseline. Around 50 =
 * normal activity, higher values = hotter-than-usual service activity.
 */
export type BuzzScoreRedditMarketSentimentResponse = number;

export const buzzScoreRedditMarketSentimentResponseInternalSchema: Schema<BuzzScoreRedditMarketSentimentResponse> =
  s.of<BuzzScoreRedditMarketSentimentResponse>(s.union([s.float64()]));

export const buzzScoreRedditMarketSentimentResponseSchema: Schema<BuzzScoreRedditMarketSentimentResponse> =
  s.lazySchema(() =>
    s.of<BuzzScoreRedditMarketSentimentResponse>(s.union([s.float64().check(s.gte(0), s.lte(100))])),
  );
