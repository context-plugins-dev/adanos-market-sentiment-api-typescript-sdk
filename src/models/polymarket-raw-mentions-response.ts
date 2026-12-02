import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  polymarketRawMentionItemInternalSchema,
  polymarketRawMentionItemSchema,
  type PolymarketRawMentionItem,
} from "./polymarket-raw-mention-item.js";

/** Paginated raw Polymarket snapshot rows for a single stock ticker. */
export type PolymarketRawMentionsResponse = {
  /**
   * Instrument Graph key: the company key for a stock (AAPL, BNY), the product key for an ETF (EWG)
   */
  ticker: string;
  /** Lookback window used for the query */
  periodDays: number;
  /**
   * Total number of matching raw rows before limit and offset are applied; only the requested page
   * is returned
   */
  count: number;
  /** Raw market snapshot rows ordered by newest first */
  results: PolymarketRawMentionItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const polymarketRawMentionsResponseProperties: s.Shape<PolymarketRawMentionsResponse> = {
  ticker: s.string(),
  periodDays: s.int(),
  count: s.int(),
  results: s.array(s.lazy(() => polymarketRawMentionItemInternalSchema)),
  _keysMap: {
    periodDays: "period_days",
  },
};

export const polymarketRawMentionsResponseInternalSchema: Schema<PolymarketRawMentionsResponse> =
  s.object<PolymarketRawMentionsResponse>(polymarketRawMentionsResponseProperties, {
    additionalProperties: s.json(),
  });

export const polymarketRawMentionsResponseSchema: Schema<PolymarketRawMentionsResponse> = s.lazySchema(() =>
  s.object<PolymarketRawMentionsResponse>(
    {
      ...polymarketRawMentionsResponseProperties,
      periodDays: s.int().check(s.gte(1)),
      count: s.int().check(s.gte(0)),
      results: s.array(s.lazy(() => polymarketRawMentionItemSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
