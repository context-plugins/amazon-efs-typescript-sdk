import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FileSystemPolicyDescription = {
  /** Specifies the EFS file system to which the FileSystemPolicy applies. */
  fileSystemId?: string;
  /** The JSON formatted FileSystemPolicy for the EFS file system. */
  policy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fileSystemPolicyDescriptionSchema: Schema<FileSystemPolicyDescription> =
  s.object<FileSystemPolicyDescription>(
    {
      fileSystemId: s.optional(s.string()),
      policy: s.optional(s.string()),
      _keysMap: {
        fileSystemId: "FileSystemId",
        policy: "Policy",
      },
    },
    { additionalProperties: s.json() },
  );
