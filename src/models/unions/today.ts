import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Current UTC date used for validation */
export type Today = string;

export const todaySchema: Schema<Today> = s.of<Today>(s.union([s.dateOnly()]));
