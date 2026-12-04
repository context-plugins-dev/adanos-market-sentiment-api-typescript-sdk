import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Structured error details */
export type CompareLimitErrorDetailVariantDbnxte = {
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

export const compareLimitErrorDetailVariantDbnxteSchema: Schema<CompareLimitErrorDetailVariantDbnxte> =
  s.object<CompareLimitErrorDetailVariantDbnxte>(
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
