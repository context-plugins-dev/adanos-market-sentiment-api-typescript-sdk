import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Exact distinct union of observed proxy and explicit maker wallet hashes for the delivered scope
 * and UTC window; null when retained wallet-level trades do not fully cover the window; not a
 * complete market-wide participant census
 */
export type UniqueTraders = number;

export const uniqueTradersInternalSchema: Schema<UniqueTraders> = s.of<UniqueTraders>(s.union([s.int()]));

export const uniqueTradersSchema: Schema<UniqueTraders> = s.lazySchema(() =>
  s.of<UniqueTraders>(s.union([s.int().check(s.gte(0))])),
);
