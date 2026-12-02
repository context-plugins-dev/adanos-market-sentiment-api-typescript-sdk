import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Error message if unhealthy */
export type Error1 = string;

export const error1Schema: Schema<Error1> = s.of<Error1>(s.union([s.string()]));
