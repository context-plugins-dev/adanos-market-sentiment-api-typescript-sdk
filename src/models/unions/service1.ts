import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type Service1 = string;

export const service1Schema: Schema<Service1> = s.of<Service1>(s.union([s.string()]));
