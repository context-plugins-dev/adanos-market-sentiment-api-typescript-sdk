import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Asset type (Stock, ETF, etc.) */
export type Type2 = string;

export const type2Schema: Schema<Type2> = s.of<Type2>(s.union([s.string()]));
