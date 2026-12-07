import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConflictException = {
  errorCode?: string;
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conflictExceptionSchema: Schema<ConflictException> = s.object<ConflictException>(
  {
    errorCode: s.optional(s.string()),
    message: s.optional(s.string()),
    _keysMap: {
      errorCode: "ErrorCode",
      message: "Message",
    },
  },
  { additionalProperties: s.json() },
);
