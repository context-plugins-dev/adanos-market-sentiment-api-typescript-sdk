import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Structured error detail for compare item-count violations. */
export type CompareLimitErrorDetail = {
  /** Machine-readable error code */
  error: string;
  /** Human-readable error message */
  message: string;
  /** Maximum accepted compare items */
  maxItems: number;
  /** Compared item type, such as ticker or symbol */
  itemName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const compareLimitErrorDetailSchema: Schema<CompareLimitErrorDetail> =
  s.object<CompareLimitErrorDetail>(
    {
      error: s.string(),
      message: s.string(),
      maxItems: s.int(),
      itemName: s.string(),
      _keysMap: {
        maxItems: "max_items",
        itemName: "item_name",
      },
    },
    { additionalProperties: s.json() },
  );
