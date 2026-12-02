import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  redditRawMentionItemInternalSchema,
  redditRawMentionItemSchema,
  type RedditRawMentionItem,
} from "./reddit-raw-mention-item.js";

/** Paginated raw Reddit mentions for a single ticker. */
export type RedditRawMentionsResponse = {
  /** Stock ticker symbol */
  ticker: string;
  /** Lookback window used for the query */
  periodDays: number;
  /**
   * Total number of matching raw rows for the requested include_inherited filter before limit and
   * offset are applied; only the requested page is returned
   */
  count: number;
  /** Raw mention rows ordered by newest first */
  results: RedditRawMentionItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const redditRawMentionsResponseProperties: s.Shape<RedditRawMentionsResponse> = {
  ticker: s.string(),
  periodDays: s.int(),
  count: s.int(),
  results: s.array(s.lazy(() => redditRawMentionItemInternalSchema)),
  _keysMap: {
    periodDays: "period_days",
  },
};

export const redditRawMentionsResponseInternalSchema: Schema<RedditRawMentionsResponse> =
  s.object<RedditRawMentionsResponse>(redditRawMentionsResponseProperties, {
    additionalProperties: s.json(),
  });

export const redditRawMentionsResponseSchema: Schema<RedditRawMentionsResponse> = s.lazySchema(() =>
  s.object<RedditRawMentionsResponse>(
    {
      ...redditRawMentionsResponseProperties,
      periodDays: s.int().check(s.gte(1)),
      count: s.int().check(s.gte(0)),
      results: s.array(s.lazy(() => redditRawMentionItemSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
