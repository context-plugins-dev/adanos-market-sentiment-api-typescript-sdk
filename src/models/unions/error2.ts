import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type Error2 = string;

export const error2Schema: Schema<Error2> = s.of<Error2>(s.union([s.string()]));
