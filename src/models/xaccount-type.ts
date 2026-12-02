import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAccountType = {
  Free: "free",
  Hobby: "hobby",
  Professional: "professional",
  Premium: "premium",
} as const;
export type XAccountType = (typeof XAccountType)[keyof typeof XAccountType] | (string & {});

export const xAccountTypeSchema: EnumSchema<XAccountType> = s.enumOf<XAccountType>(XAccountType);
