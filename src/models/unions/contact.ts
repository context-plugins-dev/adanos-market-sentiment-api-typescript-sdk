import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Plan or support URL for resolving the limit */
export type Contact = string;

export const contactSchema: Schema<Contact> = s.of<Contact>(s.union([s.string()]));
