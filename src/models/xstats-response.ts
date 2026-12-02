import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** X/Twitter service statistics. */
export type XStatsResponse = {
  /** All-time number of stored X mentions @default 0 */
  totalMentions?: number;
  /** Number of unique tickers with X mentions in the database @default 0 */
  uniqueTickers?: number;
  /** X mention rows created since today's UTC midnight @default 0 */
  mentionsToday?: number;
  /** Unique tickers with X mentions since today's UTC midnight @default 0 */
  uniqueTickersToday?: number;
  /** Number of supported stock tickers @default 0 */
  supportedTickers?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const xStatsResponseSchema: Schema<XStatsResponse> = s.object<XStatsResponse>(
  {
    totalMentions: s.defaulted(s.int(), 0),
    uniqueTickers: s.defaulted(s.int(), 0),
    mentionsToday: s.defaulted(s.int(), 0),
    uniqueTickersToday: s.defaulted(s.int(), 0),
    supportedTickers: s.defaulted(s.int(), 0),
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
