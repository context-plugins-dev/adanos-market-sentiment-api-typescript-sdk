import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Service-wide X/Twitter heat score relative to the service's trailing 90-day baseline. Around 50 =
 * normal activity, higher values = hotter-than-usual X activity.
 */
export type BuzzScoreXMarketSentimentResponse = number;

export const buzzScoreXMarketSentimentResponseInternalSchema: Schema<BuzzScoreXMarketSentimentResponse> =
  s.of<BuzzScoreXMarketSentimentResponse>(s.union([s.float64()]));

export const buzzScoreXMarketSentimentResponseSchema: Schema<BuzzScoreXMarketSentimentResponse> =
  s.lazySchema(() =>
    s.of<BuzzScoreXMarketSentimentResponse>(s.union([s.float64().check(s.gte(0), s.lte(100))])),
  );
