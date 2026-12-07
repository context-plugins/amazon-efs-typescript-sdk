import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FileSystemInUse = {
  errorCode: string;
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fileSystemInUseSchema: Schema<FileSystemInUse> = s.object<FileSystemInUse>(
  {
    errorCode: s.string(),
    message: s.optional(s.string()),
    _keysMap: {
      errorCode: "ErrorCode",
      message: "Message",
    },
  },
  { additionalProperties: s.json() },
);
