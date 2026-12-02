import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Invalid query parameter value */
export type Value = string | number;

export const valueSchema: Schema<Value> = s.of<Value>(s.union([s.string(), s.int()]));
