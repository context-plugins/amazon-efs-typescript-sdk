import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  performanceModeFileSystems201521RequestSchema,
  type PerformanceModeFileSystems201521Request,
} from "./performance-mode-file-systems201521-request.js";
import { tagSchema, type Tag } from "./tag.js";
import {
  throughputModeFileSystems201521RequestSchema,
  type ThroughputModeFileSystems201521Request,
} from "./throughput-mode-file-systems201521-request.js";

export type FileSystems201521Request = {
  /** A string of up to 64 ASCII characters. Amazon EFS uses this to ensure idempotent creation. */
  creationToken: string;
  /**
   * The performance mode of the file system. We recommend generalPurpose performance mode for all
   * file systems. File systems using the maxIO performance mode can scale to higher levels of
   * aggregate throughput and operations per second with a tradeoff of slightly higher latencies for
   * most file operations. The performance mode can't be changed after the file system has been
   * created. The maxIO mode is not supported on One Zone file systems. Due to the higher
   * per-operation latencies with Max I/O, we recommend using General Purpose performance mode for
   * all file systems. Default is generalPurpose.
   */
  performanceMode?: PerformanceModeFileSystems201521Request;
  /**
   * A Boolean value that, if true, creates an encrypted file system. When creating an encrypted
   * file system, you have the option of specifying an existing Key Management Service key (KMS
   * key). If you don't specify a KMS key, then the default KMS key for Amazon EFS,
   * /aws/elasticfilesystem, is used to protect the encrypted file system.
   */
  encrypted?: boolean;
  /**
   * The ID of the KMS key that you want to use to protect the encrypted file system. This parameter
   * is required only if you want to use a non-default KMS key. If this parameter is not specified,
   * the default KMS key for Amazon EFS is used. You can specify a KMS key ID using the following
   * formats: Key ID - A unique identifier of the key, for example
   * 1234abcd-12ab-34cd-56ef-1234567890ab. ARN - An Amazon Resource Name (ARN) for the key, for
   * example arn:aws:kms:us-west-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab. Key alias
   * - A previously created display name for a key, for example alias/pro
   */
  kmsKeyId?: string;
  /**
   * Specifies the throughput mode for the file system. The mode can be bursting, provisioned, or
   * elastic. If you set ThroughputMode to provisioned, you must also set a value for
   * ProvisionedThroughputInMibps. After you create the file system, you can decrease your file
   * system's Provisioned throughput or change between the throughput modes, with certain time
   * restrictions. For more information, see Specifying throughput with provisioned mode in the
   * Amazon EFS User Guide. Default is bursting.
   */
  throughputMode?: ThroughputModeFileSystems201521Request;
  /**
   * The throughput, measured in mebibytes per second (MiBps), that you want to provision for a file
   * system that you're creating. Required if ThroughputMode is set to provisioned. Valid values are
   * 1-3414 MiBps, with the upper limit depending on Region. To increase this limit, contact Amazon
   * Web Services Support. For more information, see Amazon EFS quotas that you can increase in the
   * Amazon EFS User Guide.
   */
  provisionedThroughputInMibps?: number;
  /**
   * For One Zone file systems, specify the Amazon Web Services Availability Zone in which to create
   * the file system. Use the format us-east-1a to specify the Availability Zone. For more
   * information about One Zone file systems, see EFS file system types in the Amazon EFS User
   * Guide. One Zone file systems are not available in all Availability Zones in Amazon Web Services
   * Regions where Amazon EFS is available.
   */
  availabilityZoneName?: string;
  /**
   * Specifies whether automatic backups are enabled on the file system that you are creating. Set
   * the value to true to enable automatic backups. If you are creating a One Zone file system,
   * automatic backups are enabled by default. For more information, see Automatic backups in the
   * Amazon EFS User Guide. Default is false. However, if you specify an AvailabilityZoneName, the
   * default is true. Backup is not available in all Amazon Web Services Regions where Amazon EFS is
   * available.
   */
  backup?: boolean;
  /**
   * Use to create one or more tags associated with the file system. Each tag is a user-defined
   * key-value pair. Name your file system on creation by including a "Key":"Name","Value":"{value}"
   * key-value pair. Each key must be unique. For more information, see Tagging Amazon Web Services
   * resources in the Amazon Web Services General Reference Guide.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fileSystems201521RequestSchema: Schema<FileSystems201521Request> =
  s.object<FileSystems201521Request>(
    {
      creationToken: s.string(),
      performanceMode: s.optional(s.lazy(() => performanceModeFileSystems201521RequestSchema)),
      encrypted: s.optional(s.boolean()),
      kmsKeyId: s.optional(s.string()),
      throughputMode: s.optional(s.lazy(() => throughputModeFileSystems201521RequestSchema)),
      provisionedThroughputInMibps: s.optional(s.float64()),
      availabilityZoneName: s.optional(s.string()),
      backup: s.optional(s.boolean()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        creationToken: "CreationToken",
        performanceMode: "PerformanceMode",
        encrypted: "Encrypted",
        kmsKeyId: "KmsKeyId",
        throughputMode: "ThroughputMode",
        provisionedThroughputInMibps: "ProvisionedThroughputInMibps",
        availabilityZoneName: "AvailabilityZoneName",
        backup: "Backup",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
