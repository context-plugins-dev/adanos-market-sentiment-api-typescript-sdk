import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type SentimentScoreCryptoCompareTokenItem = number;

export const sentimentScoreCryptoCompareTokenItemInternalSchema: Schema<SentimentScoreCryptoCompareTokenItem> =
  s.of<SentimentScoreCryptoCompareTokenItem>(s.union([s.float64()]));

export const sentimentScoreCryptoCompareTokenItemSchema: Schema<SentimentScoreCryptoCompareTokenItem> =
  s.lazySchema(() =>
    s.of<SentimentScoreCryptoCompareTokenItem>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
  );
