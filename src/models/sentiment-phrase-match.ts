import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Whitelisted directional finance phrase metadata. */
export type SentimentPhraseMatch = {
  /** Matched finance phrase */
  phrase: string;
  /** Internal phrase sentiment score */
  score: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sentimentPhraseMatchSchema: Schema<SentimentPhraseMatch> = s.object<SentimentPhraseMatch>(
  {
    phrase: s.string(),
    score: s.float64(),
  },
  { additionalProperties: s.json() },
);
