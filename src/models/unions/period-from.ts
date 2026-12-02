import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Resolved inclusive UTC start date */
export type PeriodFrom = string;

export const periodFromSchema: Schema<PeriodFrom> = s.of<PeriodFrom>(s.union([s.dateOnly()]));
