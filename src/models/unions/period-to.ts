import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Resolved inclusive UTC end date */
export type PeriodTo = string;

export const periodToSchema: Schema<PeriodTo> = s.of<PeriodTo>(s.union([s.dateOnly()]));
