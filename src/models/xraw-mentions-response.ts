import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  xRawMentionItemInternalSchema,
  xRawMentionItemSchema,
  type XRawMentionItem,
} from "./xraw-mention-item.js";

/** Paginated raw tweet mentions for a single stock ticker. */
export type XRawMentionsResponse = {
  /** Stock ticker symbol */
  ticker: string;
  /** Lookback window used for the query */
  periodDays: number;
  /**
   * Total number of matching raw rows before limit and offset are applied; only the requested page
   * is returned
   */
  count: number;
  /** Raw tweet rows ordered by newest first */
  results: XRawMentionItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const xRawMentionsResponseProperties: s.Shape<XRawMentionsResponse> = {
  ticker: s.string(),
  periodDays: s.int(),
  count: s.int(),
  results: s.array(s.lazy(() => xRawMentionItemInternalSchema)),
  _keysMap: {
    periodDays: "period_days",
  },
};

export const xRawMentionsResponseInternalSchema: Schema<XRawMentionsResponse> =
  s.object<XRawMentionsResponse>(xRawMentionsResponseProperties, { additionalProperties: s.json() });

export const xRawMentionsResponseSchema: Schema<XRawMentionsResponse> = s.lazySchema(() =>
  s.object<XRawMentionsResponse>(
    {
      ...xRawMentionsResponseProperties,
      periodDays: s.int().check(s.gte(1)),
      count: s.int().check(s.gte(0)),
      results: s.array(s.lazy(() => xRawMentionItemSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
