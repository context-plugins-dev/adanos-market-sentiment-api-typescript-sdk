import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Exact distinct union of observed proxy and explicit maker wallet hashes for the dimension and UTC
 * window; null when retained wallet-level trades do not fully cover the window
 */
export type UniqueTradersPolymarketTrendingCountry = number;

export const uniqueTradersPolymarketTrendingCountryInternalSchema: Schema<UniqueTradersPolymarketTrendingCountry> =
  s.of<UniqueTradersPolymarketTrendingCountry>(s.union([s.int()]));

export const uniqueTradersPolymarketTrendingCountrySchema: Schema<UniqueTradersPolymarketTrendingCountry> =
  s.lazySchema(() => s.of<UniqueTradersPolymarketTrendingCountry>(s.union([s.int().check(s.gte(0))])));
