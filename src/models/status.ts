import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Describes the status of the replication configuration. For more information about replication
 * status, see Viewing replication details in the Amazon EFS User Guide.
 */
export const Status = {
  Enabled: "ENABLED",
  Enabling: "ENABLING",
  Deleting: "DELETING",
  Error: "ERROR",
  Paused: "PAUSED",
  Pausing: "PAUSING",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
