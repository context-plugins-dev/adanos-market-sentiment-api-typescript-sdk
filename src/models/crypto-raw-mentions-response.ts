import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cryptoRawMentionItemInternalSchema,
  cryptoRawMentionItemSchema,
  type CryptoRawMentionItem,
} from "./crypto-raw-mention-item.js";

/** Paginated raw Reddit crypto mentions for a single symbol. */
export type CryptoRawMentionsResponse = {
  /** Crypto symbol */
  symbol: string;
  /** Lookback window used for the query */
  periodDays: number;
  /**
   * Total number of matching raw rows for the requested include_inherited filter before limit and
   * offset are applied; only the requested page is returned
   */
  count: number;
  /** Raw mention rows ordered by newest first */
  results: CryptoRawMentionItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const cryptoRawMentionsResponseProperties: s.Shape<CryptoRawMentionsResponse> = {
  symbol: s.string(),
  periodDays: s.int(),
  count: s.int(),
  results: s.array(s.lazy(() => cryptoRawMentionItemInternalSchema)),
  _keysMap: {
    periodDays: "period_days",
  },
};

export const cryptoRawMentionsResponseInternalSchema: Schema<CryptoRawMentionsResponse> =
  s.object<CryptoRawMentionsResponse>(cryptoRawMentionsResponseProperties, {
    additionalProperties: s.json(),
  });

export const cryptoRawMentionsResponseSchema: Schema<CryptoRawMentionsResponse> = s.lazySchema(() =>
  s.object<CryptoRawMentionsResponse>(
    {
      ...cryptoRawMentionsResponseProperties,
      periodDays: s.int().check(s.gte(1)),
      count: s.int().check(s.gte(0)),
      results: s.array(s.lazy(() => cryptoRawMentionItemSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
