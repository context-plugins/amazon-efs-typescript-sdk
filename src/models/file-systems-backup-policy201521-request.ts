import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { backupPolicySchema, type BackupPolicy } from "./backup-policy.js";

export type FileSystemsBackupPolicy201521Request = {
  backupPolicy: BackupPolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fileSystemsBackupPolicy201521RequestSchema: Schema<FileSystemsBackupPolicy201521Request> =
  s.object<FileSystemsBackupPolicy201521Request>(
    {
      backupPolicy: backupPolicySchema,
      _keysMap: {
        backupPolicy: "BackupPolicy",
      },
    },
    { additionalProperties: s.json() },
  );
