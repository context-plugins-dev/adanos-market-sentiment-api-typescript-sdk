import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Company or fund name from resolved instrument metadata or the Legacy reference (null if
 * unavailable)
 */
export type CompanyName1 = string;

export const companyName1Schema: Schema<CompanyName1> = s.of<CompanyName1>(s.union([s.string()]));
