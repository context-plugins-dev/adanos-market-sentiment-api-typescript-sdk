import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Weighted implied sentiment; null when no underlying trades exist in the selected period */
export type SentimentScorePolymarketTrendingCountry = number;

export const sentimentScorePolymarketTrendingCountryInternalSchema: Schema<SentimentScorePolymarketTrendingCountry> =
  s.of<SentimentScorePolymarketTrendingCountry>(s.union([s.float64()]));

export const sentimentScorePolymarketTrendingCountrySchema: Schema<SentimentScorePolymarketTrendingCountry> =
  s.lazySchema(() =>
    s.of<SentimentScorePolymarketTrendingCountry>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
  );
