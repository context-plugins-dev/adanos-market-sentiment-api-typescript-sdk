import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type BearishPctCryptoCompareTokenItem = number;

export const bearishPctCryptoCompareTokenItemInternalSchema: Schema<BearishPctCryptoCompareTokenItem> =
  s.of<BearishPctCryptoCompareTokenItem>(s.union([s.int()]));

export const bearishPctCryptoCompareTokenItemSchema: Schema<BearishPctCryptoCompareTokenItem> = s.lazySchema(
  () => s.of<BearishPctCryptoCompareTokenItem>(s.union([s.int().check(s.gte(0), s.lte(100))])),
);
