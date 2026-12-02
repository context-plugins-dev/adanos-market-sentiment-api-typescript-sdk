import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Company name */
export type CompanyName2 = string;

export const companyName2Schema: Schema<CompanyName2> = s.of<CompanyName2>(s.union([s.string()]));
