import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Describes the status of the file system's backup policy. ENABLED – EFS is automatically backing
 * up the file system. ENABLING – EFS is turning on automatic backups for the file system. DISABLED
 * – Automatic back ups are turned off for the file system. DISABLING – EFS is turning off automatic
 * backups for the file system.
 */
export const StatusAmazonElasticFileSystemOperationsApi = {
  Enabled: "ENABLED",
  Enabling: "ENABLING",
  Disabled: "DISABLED",
  Disabling: "DISABLING",
} as const;
export type StatusAmazonElasticFileSystemOperationsApi =
  | (typeof StatusAmazonElasticFileSystemOperationsApi)[keyof typeof StatusAmazonElasticFileSystemOperationsApi]
  | (string & {});

export const statusAmazonElasticFileSystemOperationsApiSchema: EnumSchema<StatusAmazonElasticFileSystemOperationsApi> =
  s.enumOf<StatusAmazonElasticFileSystemOperationsApi>(StatusAmazonElasticFileSystemOperationsApi);
