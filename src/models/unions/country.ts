import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Country of headquarters */
export type Country = string;

export const countrySchema: Schema<Country> = s.of<Country>(s.union([s.string()]));
