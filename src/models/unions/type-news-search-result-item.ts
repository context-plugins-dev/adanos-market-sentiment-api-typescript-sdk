import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Asset type (Stock, ETF, etc.) */
export type TypeNewsSearchResultItem = string;

export const typeNewsSearchResultItemSchema: Schema<TypeNewsSearchResultItem> =
  s.of<TypeNewsSearchResultItem>(s.union([s.string()]));
