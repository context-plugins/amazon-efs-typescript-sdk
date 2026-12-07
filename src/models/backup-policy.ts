import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonElasticFileSystemOperationsApiSchema,
  type StatusAmazonElasticFileSystemOperationsApi,
} from "./status-amazon-elastic-file-system-operations-api.js";

export type BackupPolicy = {
  /**
   * Describes the status of the file system's backup policy. ENABLED – EFS is automatically backing
   * up the file system. ENABLING – EFS is turning on automatic backups for the file system.
   * DISABLED – Automatic back ups are turned off for the file system. DISABLING – EFS is turning
   * off automatic backups for the file system.
   */
  status: StatusAmazonElasticFileSystemOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const backupPolicySchema: Schema<BackupPolicy> = s.object<BackupPolicy>(
  {
    status: statusAmazonElasticFileSystemOperationsApiSchema,
    _keysMap: {
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
