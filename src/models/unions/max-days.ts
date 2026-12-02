import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Maximum days accepted by the endpoint */
export type MaxDays = number;

export const maxDaysSchema: Schema<MaxDays> = s.of<MaxDays>(s.union([s.int()]));
