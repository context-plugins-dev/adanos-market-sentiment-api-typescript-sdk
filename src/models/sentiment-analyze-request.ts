import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Direct text sentiment analysis request. */
export type SentimentAnalyzeRequest = {
  /** Financial or trading text to analyze. */
  text: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const sentimentAnalyzeRequestProperties: s.Shape<SentimentAnalyzeRequest> = {
  text: s.string(),
};

export const sentimentAnalyzeRequestInternalSchema: Schema<SentimentAnalyzeRequest> =
  s.object<SentimentAnalyzeRequest>(sentimentAnalyzeRequestProperties, { additionalProperties: s.json() });

export const sentimentAnalyzeRequestSchema: Schema<SentimentAnalyzeRequest> = s.lazySchema(() =>
  s.object<SentimentAnalyzeRequest>(
    {
      ...sentimentAnalyzeRequestProperties,
      text: s.string().check(s.minLength(1), s.maxLength(2048)),
    },
    { additionalProperties: s.json() },
  ),
);
