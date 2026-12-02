import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Company or fund name from resolved instrument metadata or the Legacy reference */
export type CompanyName = string;

export const companyNameSchema: Schema<CompanyName> = s.of<CompanyName>(s.union([s.string()]));
