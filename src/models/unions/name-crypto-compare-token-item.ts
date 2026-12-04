import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type NameCryptoCompareTokenItem = string;

export const nameCryptoCompareTokenItemSchema: Schema<NameCryptoCompareTokenItem> =
  s.of<NameCryptoCompareTokenItem>(s.union([s.string()]));
