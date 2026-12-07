import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FileSystemAlreadyExistsError = {
  errorCode: string;
  message?: string;
  fileSystemId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fileSystemAlreadyExistsErrorSchema: Schema<FileSystemAlreadyExistsError> =
  s.object<FileSystemAlreadyExistsError>(
    {
      errorCode: s.string(),
      message: s.optional(s.string()),
      fileSystemId: s.string(),
      _keysMap: {
        errorCode: "ErrorCode",
        message: "Message",
        fileSystemId: "FileSystemId",
      },
    },
    { additionalProperties: s.json() },
  );
