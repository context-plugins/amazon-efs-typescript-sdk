import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the file system's replication overwrite protection. ENABLED – The file system
 * cannot be used as the destination file system in a replication configuration. The file system is
 * writeable. Replication overwrite protection is ENABLED by default. DISABLED – The file system can
 * be used as the destination file system in a replication configuration. The file system is
 * read-only and can only be modified by EFS replication. REPLICATING – The file system is being
 * used as the destination file system in a replication configuration. The file system is read-only
 * and is modified only by EFS repl
 */
export const ReplicationOverwriteProtection = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
  Replicating: "REPLICATING",
} as const;
export type ReplicationOverwriteProtection =
  | (typeof ReplicationOverwriteProtection)[keyof typeof ReplicationOverwriteProtection]
  | (string & {});

export const replicationOverwriteProtectionSchema: EnumSchema<ReplicationOverwriteProtection> =
  s.enumOf<ReplicationOverwriteProtection>(ReplicationOverwriteProtection);
