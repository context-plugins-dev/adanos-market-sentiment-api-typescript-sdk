import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Buzz score from tweet activity. Components: mentions (20), sentiment (20), quality (10), author
 * diversity (14) and trend (-10 to +20). Asymptotic scaling caps at 100.
 */
export type BuzzScore9 = number;

export const buzzScore9InternalSchema: Schema<BuzzScore9> = s.of<BuzzScore9>(s.union([s.float64()]));

export const buzzScore9Schema: Schema<BuzzScore9> = s.lazySchema(() =>
  s.of<BuzzScore9>(s.union([s.float64().check(s.gte(0), s.lte(100))])),
);
