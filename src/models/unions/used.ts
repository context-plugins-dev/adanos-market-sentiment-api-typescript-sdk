import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Requests used in the current window */
export type Used = number;

export const usedSchema: Schema<Used> = s.of<Used>(s.union([s.int()]));
