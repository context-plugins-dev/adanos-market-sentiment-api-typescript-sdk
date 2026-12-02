import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { buzzScore3InternalSchema, buzzScore3Schema, type BuzzScore3 } from "./unions/buzz-score3.js";
import {
  sentimentScore4InternalSchema,
  sentimentScore4Schema,
  type SentimentScore4,
} from "./unions/sentiment-score4.js";

/** X author contributor metrics for a stock detail response. */
export type XTopAuthor = {
  /** Public X/Twitter username */
  author: string;
  /** Tweet mentions by this author in the selected period */
  mentions: number;
  /** Average sentiment score for this author's mentions in the selected period */
  sentimentScore?: SentimentScore4;
  /** Contributor-level buzz score for this author in the selected period */
  buzzScore?: BuzzScore3;
  /**
   * Deprecated alias for mentions. Use mentions instead.
   *
   * @deprecated
   */
  count: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const xTopAuthorProperties: s.Shape<XTopAuthor> = {
  author: s.string(),
  mentions: s.int(),
  sentimentScore: s.optional(s.lazy(() => sentimentScore4InternalSchema)),
  buzzScore: s.optional(s.lazy(() => buzzScore3InternalSchema)),
  count: s.int(),
  _keysMap: {
    sentimentScore: "sentiment_score",
    buzzScore: "buzz_score",
  },
};

export const xTopAuthorInternalSchema: Schema<XTopAuthor> = s.object<XTopAuthor>(xTopAuthorProperties, {
  additionalProperties: s.json(),
});

export const xTopAuthorSchema: Schema<XTopAuthor> = s.lazySchema(() =>
  s.object<XTopAuthor>(
    {
      ...xTopAuthorProperties,
      mentions: s.int().check(s.gte(0)),
      sentimentScore: s.optional(s.lazy(() => sentimentScore4Schema)),
      buzzScore: s.optional(s.lazy(() => buzzScore3Schema)),
      count: s.int().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
