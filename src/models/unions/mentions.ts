import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Total mentions in the selected period */
export type Mentions = number;

export const mentionsSchema: Schema<Mentions> = s.of<Mentions>(s.union([s.int()]));
