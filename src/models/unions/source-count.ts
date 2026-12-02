import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Number of sources with mentions */
export type SourceCount = number;

export const sourceCountSchema: Schema<SourceCount> = s.of<SourceCount>(s.union([s.int()]));
