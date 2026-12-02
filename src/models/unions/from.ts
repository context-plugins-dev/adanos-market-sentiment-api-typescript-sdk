import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Start date in YYYY-MM-DD. Inclusive UTC date. */
export type From = string;

export const fromSchema: Schema<From> = s.of<From>(s.union([s.dateOnly()]));
