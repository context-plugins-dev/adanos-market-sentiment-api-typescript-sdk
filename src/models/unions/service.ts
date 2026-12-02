import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Service identifier */
export type Service = string;

export const serviceSchema: Schema<Service> = s.of<Service>(s.union([s.string()]));
