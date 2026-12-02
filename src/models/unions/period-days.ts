import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Analysis period in days */
export type PeriodDays = number;

export const periodDaysSchema: Schema<PeriodDays> = s.of<PeriodDays>(s.union([s.int()]));
