import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Service-wide News heat score relative to the service's trailing 90-day baseline. Around 50 =
 * normal coverage heat, higher values = hotter-than-usual coverage.
 */
export type BuzzScoreNewsMarketSentimentResponse = number;

export const buzzScoreNewsMarketSentimentResponseInternalSchema: Schema<BuzzScoreNewsMarketSentimentResponse> =
  s.of<BuzzScoreNewsMarketSentimentResponse>(s.union([s.float64()]));

export const buzzScoreNewsMarketSentimentResponseSchema: Schema<BuzzScoreNewsMarketSentimentResponse> =
  s.lazySchema(() =>
    s.of<BuzzScoreNewsMarketSentimentResponse>(s.union([s.float64().check(s.gte(0), s.lte(100))])),
  );
