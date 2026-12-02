import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Earliest date retained for the endpoint */
export type RetentionFrom = string;

export const retentionFromSchema: Schema<RetentionFrom> = s.of<RetentionFrom>(s.union([s.dateOnly()]));
