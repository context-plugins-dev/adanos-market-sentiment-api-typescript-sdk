import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Requests remaining in the current window */
export type Remaining = number;

export const remainingSchema: Schema<Remaining> = s.of<Remaining>(s.union([s.int()]));
