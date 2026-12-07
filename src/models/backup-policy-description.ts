import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { backupPolicySchema, type BackupPolicy } from "./backup-policy.js";

export type BackupPolicyDescription = {
  backupPolicy?: BackupPolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const backupPolicyDescriptionSchema: Schema<BackupPolicyDescription> =
  s.object<BackupPolicyDescription>(
    {
      backupPolicy: s.optional(s.lazy(() => backupPolicySchema)),
      _keysMap: {
        backupPolicy: "BackupPolicy",
      },
    },
    { additionalProperties: s.json() },
  );
