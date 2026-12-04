import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Sentiment label (positive/negative/neutral) */
export type SentimentLabelCryptoRawMentionItem = string;

export const sentimentLabelCryptoRawMentionItemSchema: Schema<SentimentLabelCryptoRawMentionItem> =
  s.of<SentimentLabelCryptoRawMentionItem>(s.union([s.string()]));
