import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** News service statistics. */
export type NewsStatsResponse = {
  /** All-time number of stored news stock mentions */
  totalMentions: number;
  /** Number of unique tickers with news mentions */
  uniqueTickers: number;
  /** News mention rows created since today's UTC midnight @default 0 */
  mentionsToday?: number;
  /** Unique tickers with news mention rows since today's UTC midnight @default 0 */
  uniqueTickersToday?: number;
  /** Number of supported public tickers in the News reference catalog */
  supportedTickers: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const newsStatsResponseSchema: Schema<NewsStatsResponse> = s.object<NewsStatsResponse>(
  {
    totalMentions: s.int(),
    uniqueTickers: s.int(),
    mentionsToday: s.defaulted(s.int(), 0),
    uniqueTickersToday: s.defaulted(s.int(), 0),
    supportedTickers: s.int(),
    _keysMap: {
      totalMentions: "total_mentions",
      uniqueTickers: "unique_tickers",
      mentionsToday: "mentions_today",
      uniqueTickersToday: "unique_tickers_today",
      supportedTickers: "supported_tickers",
    },
  },
  { additionalProperties: s.json() },
);
