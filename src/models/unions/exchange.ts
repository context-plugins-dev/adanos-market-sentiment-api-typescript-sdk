import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Stock exchange (NYSE, NASDAQ, etc.) */
export type Exchange = string;

export const exchangeSchema: Schema<Exchange> = s.of<Exchange>(s.union([s.string()]));
