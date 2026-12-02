import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Author username */
export type Author1 = string;

export const author1Schema: Schema<Author1> = s.of<Author1>(s.union([s.string()]));
