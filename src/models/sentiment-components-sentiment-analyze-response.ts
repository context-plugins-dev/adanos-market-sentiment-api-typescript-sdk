import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sentimentPhraseMatchSchema, type SentimentPhraseMatch } from "./sentiment-phrase-match.js";
import { robertaScoreInternalSchema, robertaScoreSchema, type RobertaScore } from "./unions/roberta-score.js";
import {
  vaderCompoundInternalSchema,
  vaderCompoundSchema,
  type VaderCompound,
} from "./unions/vader-compound.js";

/** Whitelisted finance sentiment engine components */
export type SentimentComponentsSentimentAnalyzeResponse = {
  /** Sentiment engine version */
  engineVersion: string;
  /** VADER compound score after finance lexicon tuning */
  vaderCompound?: VaderCompound;
  /** RoBERTa ONNX sentiment score when ensemble inference runs */
  robertaScore?: RobertaScore;
  /** Emoji-derived sentiment score */
  emojiScore: number;
  /** Directional finance phrase adjustment */
  phraseAdjustment: number;
  /** Directional finance phrases matched by the engine */
  phraseMatches?: SentimentPhraseMatch[];
  /** Contextual finance phrases that dampened or informed scoring */
  contextualFinanceMatches?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const sentimentComponentsSentimentAnalyzeResponseProperties: s.Shape<SentimentComponentsSentimentAnalyzeResponse> =
  {
    engineVersion: s.string(),
    vaderCompound: s.optional(s.lazy(() => vaderCompoundInternalSchema)),
    robertaScore: s.optional(s.lazy(() => robertaScoreInternalSchema)),
    emojiScore: s.float64(),
    phraseAdjustment: s.float64(),
    phraseMatches: s.optional(s.array(s.lazy(() => sentimentPhraseMatchSchema))),
    contextualFinanceMatches: s.optional(s.array(s.string())),
    _keysMap: {
      engineVersion: "engine_version",
      vaderCompound: "vader_compound",
      robertaScore: "roberta_score",
      emojiScore: "emoji_score",
      phraseAdjustment: "phrase_adjustment",
      phraseMatches: "phrase_matches",
      contextualFinanceMatches: "contextual_finance_matches",
    },
  };

export const sentimentComponentsSentimentAnalyzeResponseInternalSchema: Schema<SentimentComponentsSentimentAnalyzeResponse> =
  s.object<SentimentComponentsSentimentAnalyzeResponse>(
    sentimentComponentsSentimentAnalyzeResponseProperties,
    { additionalProperties: s.json() },
  );

export const sentimentComponentsSentimentAnalyzeResponseSchema: Schema<SentimentComponentsSentimentAnalyzeResponse> =
  s.lazySchema(() =>
    s.object<SentimentComponentsSentimentAnalyzeResponse>(
      {
        ...sentimentComponentsSentimentAnalyzeResponseProperties,
        vaderCompound: s.optional(s.lazy(() => vaderCompoundSchema)),
        robertaScore: s.optional(s.lazy(() => robertaScoreSchema)),
        emojiScore: s.float64().check(s.gte(-1), s.lte(1)),
      },
      { additionalProperties: s.json() },
    ),
  );
