import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Success ratio */
export type SuccessRate1 = number;

export const successRate1Schema: Schema<SuccessRate1> = s.of<SuccessRate1>(s.union([s.float64()]));
