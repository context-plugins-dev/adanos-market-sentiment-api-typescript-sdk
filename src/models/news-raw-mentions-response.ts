import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  newsRawMentionItemInternalSchema,
  newsRawMentionItemSchema,
  type NewsRawMentionItem,
} from "./news-raw-mention-item.js";

/** Paginated raw news mentions for a single stock ticker. */
export type NewsRawMentionsResponse = {
  /** Stock ticker symbol */
  ticker: string;
  /** Lookback window used for the query */
  periodDays: number;
  /**
   * Total number of matching raw rows before limit and offset are applied; only the requested page
   * is returned
   */
  count: number;
  /** Raw news mention rows ordered by newest first */
  results: NewsRawMentionItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const newsRawMentionsResponseProperties: s.Shape<NewsRawMentionsResponse> = {
  ticker: s.string(),
  periodDays: s.int(),
  count: s.int(),
  results: s.array(s.lazy(() => newsRawMentionItemInternalSchema)),
  _keysMap: {
    periodDays: "period_days",
  },
};

export const newsRawMentionsResponseInternalSchema: Schema<NewsRawMentionsResponse> =
  s.object<NewsRawMentionsResponse>(newsRawMentionsResponseProperties, { additionalProperties: s.json() });

export const newsRawMentionsResponseSchema: Schema<NewsRawMentionsResponse> = s.lazySchema(() =>
  s.object<NewsRawMentionsResponse>(
    {
      ...newsRawMentionsResponseProperties,
      periodDays: s.int().check(s.gte(1)),
      count: s.int().check(s.gte(0)),
      results: s.array(s.lazy(() => newsRawMentionItemSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
