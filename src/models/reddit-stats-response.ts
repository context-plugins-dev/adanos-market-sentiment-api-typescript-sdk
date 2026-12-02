import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Service statistics. */
export type RedditStatsResponse = {
  /** All-time number of stored Reddit stock mentions */
  totalMentions: number;
  /** Number of unique tickers with mentions */
  uniqueTickers: number;
  /**
   * Stock mention rows created since today's UTC midnight, including posts, comments and inherited
   * thread-context mentions
   *
   * @default 0
   */
  mentionsToday?: number;
  /**
   * Unique tickers (detected using case-sensitive, uppercase-only patterns) including posts,
   * comments and inherited thread-context mentions
   *
   * @default 0
   */
  uniqueTickersToday?: number;
  /** Number of supported stock tickers */
  supportedTickers: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redditStatsResponseSchema: Schema<RedditStatsResponse> = s.object<RedditStatsResponse>(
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
