import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** High-level crypto dataset statistics. */
export type CryptoStatsResponse = {
  /** All-time number of stored Reddit Crypto mentions */
  totalMentions: number;
  uniqueTokens: number;
  /** @default 0 */
  mentionsToday?: number;
  /** @default 0 */
  uniqueTokensToday?: number;
  supportedTokens: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cryptoStatsResponseSchema: Schema<CryptoStatsResponse> = s.object<CryptoStatsResponse>(
  {
    totalMentions: s.int(),
    uniqueTokens: s.int(),
    mentionsToday: s.defaulted(s.int(), 0),
    uniqueTokensToday: s.defaulted(s.int(), 0),
    supportedTokens: s.int(),
    _keysMap: {
      totalMentions: "total_mentions",
      uniqueTokens: "unique_tokens",
      mentionsToday: "mentions_today",
      uniqueTokensToday: "unique_tokens_today",
      supportedTokens: "supported_tokens",
    },
  },
  { additionalProperties: s.json() },
);
