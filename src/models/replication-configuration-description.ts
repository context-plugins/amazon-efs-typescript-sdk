import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { destinationSchema, type Destination } from "./destination.js";

export type ReplicationConfigurationDescription = {
  /** The ID of the source Amazon EFS file system that is being replicated. */
  sourceFileSystemId: string;
  /** The Amazon Web Services Region in which the source EFS file system is located. */
  sourceFileSystemRegion: string;
  /**
   * The Amazon Resource Name (ARN) of the current source file system in the replication
   * configuration.
   */
  sourceFileSystemArn: string;
  /**
   * The Amazon Resource Name (ARN) of the original source EFS file system in the replication
   * configuration.
   */
  originalSourceFileSystemArn: string;
  /** Describes when the replication configuration was created. */
  creationTime: Date;
  /** An array of destination objects. Only one destination object is supported. */
  destinations: Destination[];
  /** ID of the Amazon Web Services account in which the source file system resides. */
  sourceFileSystemOwnerId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicationConfigurationDescriptionSchema: Schema<ReplicationConfigurationDescription> =
  s.object<ReplicationConfigurationDescription>(
    {
      sourceFileSystemId: s.string(),
      sourceFileSystemRegion: s.string(),
      sourceFileSystemArn: s.string(),
      originalSourceFileSystemArn: s.string(),
      creationTime: s.dateTime(),
      destinations: s.array(s.lazy(() => destinationSchema)),
      sourceFileSystemOwnerId: s.optional(s.string()),
      _keysMap: {
        sourceFileSystemId: "SourceFileSystemId",
        sourceFileSystemRegion: "SourceFileSystemRegion",
        sourceFileSystemArn: "SourceFileSystemArn",
        originalSourceFileSystemArn: "OriginalSourceFileSystemArn",
        creationTime: "CreationTime",
        destinations: "Destinations",
        sourceFileSystemOwnerId: "SourceFileSystemOwnerId",
      },
    },
    { additionalProperties: s.json() },
  );
