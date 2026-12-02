import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Filter by asset type. Omit or use 'all' for all assets. */
export const Type1 = {
  Stock: "stock",
  Etf: "etf",
  All: "all",
} as const;
export type Type1 = (typeof Type1)[keyof typeof Type1] | (string & {});

export const type1Schema: EnumSchema<Type1> = s.enumOf<Type1>(Type1);
