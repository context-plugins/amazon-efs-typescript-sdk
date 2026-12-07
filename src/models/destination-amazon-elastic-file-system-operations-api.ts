import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusDestinationSchema, type StatusDestination } from "./status-destination.js";

export type DestinationAmazonElasticFileSystemOperationsApi = {
  /**
   * Describes the status of the replication configuration. For more information about replication
   * status, see Viewing replication details in the Amazon EFS User Guide.
   */
  status: StatusDestination;
  /** The ID of the destination Amazon EFS file system. */
  fileSystemId: string;
  /** The Amazon Web Services Region in which the destination file system is located. */
  region: string;
  /**
   * The time when the most recent sync was successfully completed on the destination file system.
   * Any changes to data on the source file system that occurred before this time have been
   * successfully replicated to the destination file system. Any changes that occurred after this
   * time might not be fully replicated.
   */
  lastReplicatedTimestamp?: Date;
  /** ID of the Amazon Web Services account in which the destination file system resides. */
  ownerId?: string;
  /**
   * Message that provides details about the PAUSED or ERRROR state of the replication destination
   * configuration. For more information about replication status messages, see Viewing replication
   * details in the Amazon EFS User Guide.
   */
  statusMessage?: string;
  /**
   * Amazon Resource Name (ARN) of the IAM role in the source account that allows Amazon EFS to
   * perform replication on its behalf. This is optional for same-account replication and required
   * for cross-account replication.
   */
  roleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const destinationAmazonElasticFileSystemOperationsApiSchema: Schema<DestinationAmazonElasticFileSystemOperationsApi> =
  s.object<DestinationAmazonElasticFileSystemOperationsApi>(
    {
      status: statusDestinationSchema,
      fileSystemId: s.string(),
      region: s.string(),
      lastReplicatedTimestamp: s.optional(s.dateTime()),
      ownerId: s.optional(s.string()),
      statusMessage: s.optional(s.string()),
      roleArn: s.optional(s.string()),
      _keysMap: {
        status: "Status",
        fileSystemId: "FileSystemId",
        region: "Region",
        lastReplicatedTimestamp: "LastReplicatedTimestamp",
        ownerId: "OwnerId",
        statusMessage: "StatusMessage",
        roleArn: "RoleArn",
      },
    },
    { additionalProperties: s.json() },
  );
