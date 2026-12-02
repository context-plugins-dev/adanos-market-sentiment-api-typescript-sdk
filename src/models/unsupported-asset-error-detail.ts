import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Structured detail for unsupported v1 stock/crypto asset requests. */
export type UnsupportedAssetErrorDetail = {
  /** Machine-readable unsupported asset error code */
  errorCode: string;
  /** Human-readable unsupported asset message */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unsupportedAssetErrorDetailSchema: Schema<UnsupportedAssetErrorDetail> =
  s.object<UnsupportedAssetErrorDetail>(
    {
      errorCode: s.string(),
      message: s.string(),
      _keysMap: {
        errorCode: "error_code",
      },
    },
    { additionalProperties: s.json() },
  );
