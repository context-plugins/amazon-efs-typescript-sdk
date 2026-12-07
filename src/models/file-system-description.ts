import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fileSystemProtectionDescriptionSchema,
  type FileSystemProtectionDescription,
} from "./file-system-protection-description.js";
import { fileSystemSizeSchema, type FileSystemSize } from "./file-system-size.js";
import {
  lifeCycleStateAmazonElasticFileSystemFilesystemsApiSchema,
  type LifeCycleStateAmazonElasticFileSystemFilesystemsApi,
} from "./life-cycle-state-amazon-elastic-file-system-filesystems-api.js";
import { performanceModeSchema, type PerformanceMode } from "./performance-mode.js";
import { tagSchema, type Tag } from "./tag.js";
import { throughputModeSchema, type ThroughputMode } from "./throughput-mode.js";

export type FileSystemDescription = {
  /** The Amazon Web Services account that created the file system. */
  ownerId: string;
  /** The opaque string specified in the request. */
  creationToken: string;
  /** The ID of the file system, assigned by Amazon EFS. */
  fileSystemId: string;
  /**
   * The Amazon Resource Name (ARN) for the EFS file system, in the format
   * arn:aws:elasticfilesystem:region:account-id:file-system/file-system-id . Example with sample
   * data: arn:aws:elasticfilesystem:us-west-2:1111333322228888:file-system/fs-01234567
   */
  fileSystemArn?: string;
  /** The time that the file system was created, in seconds (since 1970-01-01T00:00:00Z). */
  creationTime: Date;
  /** The lifecycle phase of the file system. */
  lifeCycleState: LifeCycleStateAmazonElasticFileSystemFilesystemsApi;
  /**
   * You can add tags to a file system, including a Name tag. For more information, see
   * CreateFileSystem. If the file system has a Name tag, Amazon EFS returns the value in this
   * field.
   */
  name?: string;
  /**
   * The current number of mount targets that the file system has. For more information, see
   * CreateMountTarget.
   */
  numberOfMountTargets: number;
  sizeInBytes: FileSystemSize;
  /** The performance mode of the file system. */
  performanceMode: PerformanceMode;
  /** A Boolean value that, if true, indicates that the file system is encrypted. */
  encrypted?: boolean;
  /** The ID of an KMS key used to protect the encrypted file system. */
  kmsKeyId?: string;
  /**
   * Displays the file system's throughput mode. For more information, see Throughput modes in the
   * Amazon EFS User Guide.
   */
  throughputMode?: ThroughputMode;
  /**
   * The amount of provisioned throughput, measured in MiBps, for the file system. Valid for file
   * systems using ThroughputMode set to provisioned.
   */
  provisionedThroughputInMibps?: number;
  /**
   * Describes the Amazon Web Services Availability Zone in which the file system is located, and is
   * valid only for One Zone file systems. For more information, see Using EFS storage classes in
   * the Amazon EFS User Guide.
   */
  availabilityZoneName?: string;
  /**
   * The unique and consistent identifier of the Availability Zone in which the file system is
   * located, and is valid only for One Zone file systems. For example, use1-az1 is an Availability
   * Zone ID for the us-east-1 Amazon Web Services Region, and it has the same location in every
   * Amazon Web Services account.
   */
  availabilityZoneId?: string;
  /** The tags associated with the file system, presented as an array of Tag objects. */
  tags: Tag[];
  fileSystemProtection?: FileSystemProtectionDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fileSystemDescriptionSchema: Schema<FileSystemDescription> = s.object<FileSystemDescription>(
  {
    ownerId: s.string(),
    creationToken: s.string(),
    fileSystemId: s.string(),
    fileSystemArn: s.optional(s.string()),
    creationTime: s.dateTime(),
    lifeCycleState: lifeCycleStateAmazonElasticFileSystemFilesystemsApiSchema,
    name: s.optional(s.string()),
    numberOfMountTargets: s.int(),
    sizeInBytes: fileSystemSizeSchema,
    performanceMode: performanceModeSchema,
    encrypted: s.optional(s.boolean()),
    kmsKeyId: s.optional(s.string()),
    throughputMode: s.optional(s.lazy(() => throughputModeSchema)),
    provisionedThroughputInMibps: s.optional(s.float64()),
    availabilityZoneName: s.optional(s.string()),
    availabilityZoneId: s.optional(s.string()),
    tags: s.array(s.lazy(() => tagSchema)),
    fileSystemProtection: s.optional(s.lazy(() => fileSystemProtectionDescriptionSchema)),
    _keysMap: {
      ownerId: "OwnerId",
      creationToken: "CreationToken",
      fileSystemId: "FileSystemId",
      fileSystemArn: "FileSystemArn",
      creationTime: "CreationTime",
      lifeCycleState: "LifeCycleState",
      name: "Name",
      numberOfMountTargets: "NumberOfMountTargets",
      sizeInBytes: "SizeInBytes",
      performanceMode: "PerformanceMode",
      encrypted: "Encrypted",
      kmsKeyId: "KmsKeyId",
      throughputMode: "ThroughputMode",
      provisionedThroughputInMibps: "ProvisionedThroughputInMibps",
      availabilityZoneName: "AvailabilityZoneName",
      availabilityZoneId: "AvailabilityZoneId",
      tags: "Tags",
      fileSystemProtection: "FileSystemProtection",
    },
  },
  { additionalProperties: s.json() },
);
