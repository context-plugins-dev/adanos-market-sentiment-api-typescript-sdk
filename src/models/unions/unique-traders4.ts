import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Exact service-wide observed participant/proxy-wallet union in the selected period; null when
 * retained wallet-level trades do not fully cover the requested window
 */
export type UniqueTraders4 = number;

export const uniqueTraders4InternalSchema: Schema<UniqueTraders4> = s.of<UniqueTraders4>(s.union([s.int()]));

export const uniqueTraders4Schema: Schema<UniqueTraders4> = s.lazySchema(() =>
  s.of<UniqueTraders4>(s.union([s.int().check(s.gte(0))])),
);
