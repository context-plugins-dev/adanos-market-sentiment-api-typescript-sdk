import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** End date in YYYY-MM-DD. Inclusive UTC date. Omit to use the current UTC date. */
export type To = string;

export const toSchema: Schema<To> = s.of<To>(s.union([s.dateOnly()]));
