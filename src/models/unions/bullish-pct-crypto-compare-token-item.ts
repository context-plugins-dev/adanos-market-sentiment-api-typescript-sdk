import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type BullishPctCryptoCompareTokenItem = number;

export const bullishPctCryptoCompareTokenItemInternalSchema: Schema<BullishPctCryptoCompareTokenItem> =
  s.of<BullishPctCryptoCompareTokenItem>(s.union([s.int()]));

export const bullishPctCryptoCompareTokenItemSchema: Schema<BullishPctCryptoCompareTokenItem> = s.lazySchema(
  () => s.of<BullishPctCryptoCompareTokenItem>(s.union([s.int().check(s.gte(0), s.lte(100))])),
);
