import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Exact distinct union of observed proxy and explicit maker wallet hashes for the dimension and UTC
 * window; null when retained wallet-level trades do not fully cover the window
 */
export type UniqueTraders3 = number;

export const uniqueTraders3InternalSchema: Schema<UniqueTraders3> = s.of<UniqueTraders3>(s.union([s.int()]));

export const uniqueTraders3Schema: Schema<UniqueTraders3> = s.lazySchema(() =>
  s.of<UniqueTraders3>(s.union([s.int().check(s.gte(0))])),
);
