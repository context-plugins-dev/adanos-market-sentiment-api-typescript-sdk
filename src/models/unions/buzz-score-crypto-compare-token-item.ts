import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type BuzzScoreCryptoCompareTokenItem = number;

export const buzzScoreCryptoCompareTokenItemInternalSchema: Schema<BuzzScoreCryptoCompareTokenItem> =
  s.of<BuzzScoreCryptoCompareTokenItem>(s.union([s.float64()]));

export const buzzScoreCryptoCompareTokenItemSchema: Schema<BuzzScoreCryptoCompareTokenItem> = s.lazySchema(
  () => s.of<BuzzScoreCryptoCompareTokenItem>(s.union([s.float64().check(s.gte(0), s.lte(100))])),
);
