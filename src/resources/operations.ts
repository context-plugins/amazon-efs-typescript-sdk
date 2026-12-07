import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accountPreferences201521RequestSchema,
  type AccountPreferences201521Request,
} from "../models/account-preferences201521-request.js";
import {
  backupPolicyDescriptionSchema,
  type BackupPolicyDescription,
} from "../models/backup-policy-description.js";
import { badRequestSchema, type BadRequest } from "../models/bad-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createTags201521RequestSchema,
  type CreateTags201521Request,
} from "../models/create-tags201521-request.js";
import {
  deleteTags201521RequestSchema,
  type DeleteTags201521Request,
} from "../models/delete-tags201521-request.js";
import { deletionModeSchema, type DeletionMode } from "../models/deletion-mode.js";
import {
  describeAccountPreferencesResponseSchema,
  type DescribeAccountPreferencesResponse,
} from "../models/describe-account-preferences-response.js";
import {
  describeMountTargetSecurityGroupsResponseSchema,
  type DescribeMountTargetSecurityGroupsResponse,
} from "../models/describe-mount-target-security-groups-response.js";
import { describeTagsResponseSchema, type DescribeTagsResponse } from "../models/describe-tags-response.js";
import {
  fileSystemLimitExceededSchema,
  type FileSystemLimitExceeded,
} from "../models/file-system-limit-exceeded.js";
import { fileSystemNotFoundSchema, type FileSystemNotFound } from "../models/file-system-not-found.js";
import {
  fileSystemProtectionDescriptionSchema,
  type FileSystemProtectionDescription,
} from "../models/file-system-protection-description.js";
import {
  fileSystemsBackupPolicy201521RequestSchema,
  type FileSystemsBackupPolicy201521Request,
} from "../models/file-systems-backup-policy201521-request.js";
import {
  fileSystemsLifecycleConfiguration201521RequestSchema,
  type FileSystemsLifecycleConfiguration201521Request,
} from "../models/file-systems-lifecycle-configuration201521-request.js";
import {
  fileSystemsProtection201521RequestSchema,
  type FileSystemsProtection201521Request,
} from "../models/file-systems-protection201521-request.js";
import {
  fileSystemsReplicationConfiguration201521RequestSchema,
  type FileSystemsReplicationConfiguration201521Request,
} from "../models/file-systems-replication-configuration201521-request.js";
import {
  incorrectFileSystemLifeCycleStateSchema,
  type IncorrectFileSystemLifeCycleState,
} from "../models/incorrect-file-system-life-cycle-state.js";
import {
  incorrectMountTargetStateSchema,
  type IncorrectMountTargetState,
} from "../models/incorrect-mount-target-state.js";
import {
  insufficientThroughputCapacitySchema,
  type InsufficientThroughputCapacity,
} from "../models/insufficient-throughput-capacity.js";
import { internalServerErrorSchema, type InternalServerError } from "../models/internal-server-error.js";
import {
  lifecycleConfigurationDescriptionSchema,
  type LifecycleConfigurationDescription,
} from "../models/lifecycle-configuration-description.js";
import { mountTargetNotFoundSchema, type MountTargetNotFound } from "../models/mount-target-not-found.js";
import {
  mountTargetsSecurityGroups201521RequestSchema,
  type MountTargetsSecurityGroups201521Request,
} from "../models/mount-targets-security-groups201521-request.js";
import {
  putAccountPreferencesResponseSchema,
  type PutAccountPreferencesResponse,
} from "../models/put-account-preferences-response.js";
import {
  replicationConfigurationDescriptionSchema,
  type ReplicationConfigurationDescription,
} from "../models/replication-configuration-description.js";
import { tooManyRequestsSchema, type TooManyRequests } from "../models/too-many-requests.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Replication Configuration
   *
   * @remarks
   * Creates a replication conﬁguration to either a new or existing EFS file system. For more
   * information, see Amazon EFS replication in the Amazon EFS User Guide. The replication
   * configuration specifies the following: Source file system – The EFS file system that you want
   * to replicate. Destination file system – The destination file system to which the source file
   * system is replicated. There can only be one destination file system in a replication
   * configuration. A file system can be part of only one replication configuration. The destination
   * parameters for the replication configuration depend on whether you are replicating to a new
   * file system or to an existing file system, and if you are replicating across Amazon Web
   * Services accounts. See DestinationToCreate for more information. This operation requires
   * permissions for the elasticfilesystem:CreateReplicationConfiguration action. Additionally,
   * other permissions are required depending on how you are replicating file systems. For more
   * information, see Required permissions for replication in the Amazon EFS User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateReplicationConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEfsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createReplicationConfiguration(
    request: Operations.CreateReplicationConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<ReplicationConfigurationDescription, Operations.CreateReplicationConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default(
          "/2015-02-01/file-systems/{SourceFileSystemId}/replication-configuration",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "SourceFileSystemId", value: request.sourceFileSystemId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => fileSystemsReplicationConfiguration201521RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: replicationConfigurationDescriptionSchema },
        errorFactory: Operations.CreateReplicationConfigurationError,
      },
      options,
    );
  }

  /**
   * Create Tags
   *
   * @remarks
   * DEPRECATED - CreateTags is deprecated and not maintained. To create tags for EFS resources, use
   * the API action. Creates or overwrites tags associated with a file system. Each tag is a
   * key-value pair. If a tag key specified in the request already exists on the file system, this
   * operation overwrites its value with the value provided in the request. If you add the Name tag
   * to your file system, Amazon EFS returns it in the response to the DescribeFileSystems
   * operation. This operation requires permission for the elasticfilesystem:CreateTags action.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateTagsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEfsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  createTags(
    request: Operations.CreateTagsRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.CreateTagsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/2015-02-01/create-tags/{FileSystemId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "FileSystemId", value: request.fileSystemId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => createTags201521RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.CreateTagsError,
      },
      options,
    );
  }

  /**
   * Delete Replication Configuration
   *
   * @remarks
   * Deletes a replication configuration. Deleting a replication configuration ends the replication
   * process. After a replication configuration is deleted, the destination file system becomes
   * Writeable and its replication overwrite protection is re-enabled. For more information, see
   * Delete a replication configuration. This operation requires permissions for the
   * elasticfilesystem:DeleteReplicationConfiguration action.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteReplicationConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEfsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteReplicationConfiguration(
    request: Operations.DeleteReplicationConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.DeleteReplicationConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/2015-02-01/file-systems/{SourceFileSystemId}/replication-configuration",
        ),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "SourceFileSystemId", value: request.sourceFileSystemId, schema: s.string() }],
        query: [
          {
            name: "deletionMode",
            value: request.deletionMode,
            schema: s.optional(s.lazy(() => deletionModeSchema)),
          },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.DeleteReplicationConfigurationError,
      },
      options,
    );
  }

  /**
   * Delete Tags
   *
   * @remarks
   * DEPRECATED - DeleteTags is deprecated and not maintained. To remove tags from EFS resources,
   * use the API action. Deletes the specified tags from a file system. If the DeleteTags request
   * includes a tag key that doesn't exist, Amazon EFS ignores it and doesn't cause an error. For
   * more information about tags and related restrictions, see Tag restrictions in the Billing and
   * Cost Management User Guide. This operation requires permissions for the
   * elasticfilesystem:DeleteTags action.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeleteTagsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEfsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  deleteTags(
    request: Operations.DeleteTagsRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.DeleteTagsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/2015-02-01/delete-tags/{FileSystemId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "FileSystemId", value: request.fileSystemId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => deleteTags201521RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.DeleteTagsError,
      },
      options,
    );
  }

  /**
   * Describe Account Preferences
   *
   * @remarks
   * Returns the account preferences settings for the Amazon Web Services account associated with
   * the user making the request, in the current Amazon Web Services Region.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeAccountPreferencesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEfsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeAccountPreferences(
    options?: RequestOptions,
  ): ApiPromise<DescribeAccountPreferencesResponse, Operations.DescribeAccountPreferencesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2015-02-01/account-preferences"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeAccountPreferencesResponseSchema },
        errorFactory: Operations.DescribeAccountPreferencesError,
      },
      options,
    );
  }

  /**
   * Describe Backup Policy
   *
   * @remarks
   * Returns the backup policy for the specified EFS file system.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeBackupPolicyError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEfsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeBackupPolicy(
    request: Operations.DescribeBackupPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<BackupPolicyDescription, Operations.DescribeBackupPolicyError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2015-02-01/file-systems/{FileSystemId}/backup-policy"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "FileSystemId", value: request.fileSystemId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: backupPolicyDescriptionSchema },
        errorFactory: Operations.DescribeBackupPolicyError,
      },
      options,
    );
  }

  /**
   * Describe Lifecycle Configuration
   *
   * @remarks
   * Returns the current LifecycleConfiguration object for the specified EFS file system. Lifecycle
   * management uses the LifecycleConfiguration object to identify when to move files between
   * storage classes. For a file system without a LifecycleConfiguration object, the call returns an
   * empty array in the response. This operation requires permissions for the
   * elasticfilesystem:DescribeLifecycleConfiguration operation.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeLifecycleConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEfsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeLifecycleConfiguration(
    request: Operations.DescribeLifecycleConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<LifecycleConfigurationDescription, Operations.DescribeLifecycleConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2015-02-01/file-systems/{FileSystemId}/lifecycle-configuration"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "FileSystemId", value: request.fileSystemId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: lifecycleConfigurationDescriptionSchema },
        errorFactory: Operations.DescribeLifecycleConfigurationError,
      },
      options,
    );
  }

  /**
   * Describe Mount Target Security Groups
   *
   * @remarks
   * Returns the security groups currently in effect for a mount target. This operation requires
   * that the network interface of the mount target has been created and the lifecycle state of the
   * mount target is not deleted. This operation requires permissions for the following actions:
   * elasticfilesystem:DescribeMountTargetSecurityGroups action on the mount target's file system.
   * ec2:DescribeNetworkInterfaceAttribute action on the mount target's network interface.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeMountTargetSecurityGroupsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEfsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeMountTargetSecurityGroups(
    request: Operations.DescribeMountTargetSecurityGroupsRequest,
    options?: RequestOptions,
  ): ApiPromise<
    DescribeMountTargetSecurityGroupsResponse,
    Operations.DescribeMountTargetSecurityGroupsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2015-02-01/mount-targets/{MountTargetId}/security-groups"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "MountTargetId", value: request.mountTargetId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeMountTargetSecurityGroupsResponseSchema },
        errorFactory: Operations.DescribeMountTargetSecurityGroupsError,
      },
      options,
    );
  }

  /**
   * Describe Tags
   *
   * @remarks
   * DEPRECATED - The DescribeTags action is deprecated and not maintained. To view tags associated
   * with EFS resources, use the ListTagsForResource API action. Returns the tags associated with a
   * file system. The order of tags returned in the response of one DescribeTags call and the order
   * of tags returned across the responses of a multiple-call iteration (when using pagination) is
   * unspecified. This operation requires permissions for the elasticfilesystem:DescribeTags action.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeTagsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonEfsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   *
   * @deprecated
   */
  describeTags(
    request: Operations.DescribeTagsRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeTagsResponse, Operations.DescribeTagsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2015-02-01/tags/{FileSystemId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "FileSystemId", value: request.fileSystemId, schema: s.string() }],
        query: [
          { name: "MaxItems", value: request.maxItems, schema: s.optional(s.int()) },
          { name: "Marker", value: request.marker, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeTagsResponseSchema },
        errorFactory: Operations.DescribeTagsError,
      },
      options,
    );
  }

  /**
   * Modify Mount Target Security Groups
   *
   * @remarks
   * Modifies the set of security groups in effect for a mount target. When you create a mount
   * target, Amazon EFS also creates a new network interface. For more information, see
   * CreateMountTarget. This operation replaces the security groups in effect for the network
   * interface associated with a mount target, with the SecurityGroups provided in the request. This
   * operation requires that the network interface of the mount target has been created and the
   * lifecycle state of the mount target is not deleted. The operation requires permissions for the
   * following actions: elasticfilesystem:ModifyMountTargetSecurityGroups action on the mount
   * target's file system. ec2:ModifyNetworkInterfaceAttribute action on the mount target's network
   * interface.
   *
   * @returns Success
   *
   * @throws {@link Operations.ModifyMountTargetSecurityGroupsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEfsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyMountTargetSecurityGroups(
    request: Operations.ModifyMountTargetSecurityGroupsRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Operations.ModifyMountTargetSecurityGroupsError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/2015-02-01/mount-targets/{MountTargetId}/security-groups"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "MountTargetId", value: request.mountTargetId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => mountTargetsSecurityGroups201521RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Operations.ModifyMountTargetSecurityGroupsError,
      },
      options,
    );
  }

  /**
   * Put Account Preferences
   *
   * @remarks
   * Use this operation to set the account preference in the current Amazon Web Services Region to
   * use long 17 character (63 bit) or short 8 character (32 bit) resource IDs for new EFS file
   * system and mount target resources. All existing resource IDs are not affected by any changes
   * you make. You can set the ID preference during the opt-in period as EFS transitions to long
   * resource IDs. For more information, see Managing Amazon EFS resource IDs. Starting in October,
   * 2021, you will receive an error if you try to set the account preference to use the short 8
   * character format resource ID. Contact Amazon Web Services support if you receive an error and
   * must use short IDs for file system and mount target resources.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutAccountPreferencesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEfsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putAccountPreferences(
    request: Operations.PutAccountPreferencesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<PutAccountPreferencesResponse, Operations.PutAccountPreferencesError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/2015-02-01/account-preferences"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => accountPreferences201521RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: putAccountPreferencesResponseSchema },
        errorFactory: Operations.PutAccountPreferencesError,
      },
      options,
    );
  }

  /**
   * Put Backup Policy
   *
   * @remarks
   * Updates the file system's backup policy. Use this action to start or stop automatic backups of
   * the file system.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutBackupPolicyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEfsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putBackupPolicy(
    request: Operations.PutBackupPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<BackupPolicyDescription, Operations.PutBackupPolicyError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/2015-02-01/file-systems/{FileSystemId}/backup-policy"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "FileSystemId", value: request.fileSystemId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => fileSystemsBackupPolicy201521RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: backupPolicyDescriptionSchema },
        errorFactory: Operations.PutBackupPolicyError,
      },
      options,
    );
  }

  /**
   * Put Lifecycle Configuration
   *
   * @remarks
   * Use this action to manage storage for your file system. A LifecycleConfiguration consists of
   * one or more LifecyclePolicy objects that define the following: TransitionToIA – When to move
   * files in the file system from primary storage (Standard storage class) into the Infrequent
   * Access (IA) storage. TransitionToArchive – When to move files in the file system from their
   * current storage class (either IA or Standard storage) into the Archive storage. File systems
   * cannot transition into Archive storage before transitioning into IA storage. Therefore,
   * TransitionToArchive must either not be set or must be later than TransitionToIA. The Archive
   * storage class is available only for file systems that use the Elastic throughput mode and the
   * General Purpose performance mode. TransitionToPrimaryStorageClass – Whether to move files in
   * the file system back to primary storage (Standard storage class) after they are accessed in IA
   * or Archive storage. For more information, see Managing file system storage. Each Amazon EFS
   * file system supports one lifecycle configuration, which applies to all files in the file
   * system. If a LifecycleConfiguration object already exists for the specified file system, a Put
   *
   * @returns Success
   *
   * @throws {@link Operations.PutLifecycleConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEfsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putLifecycleConfiguration(
    request: Operations.PutLifecycleConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<LifecycleConfigurationDescription, Operations.PutLifecycleConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/2015-02-01/file-systems/{FileSystemId}/lifecycle-configuration"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "FileSystemId", value: request.fileSystemId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => fileSystemsLifecycleConfiguration201521RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: lifecycleConfigurationDescriptionSchema },
        errorFactory: Operations.PutLifecycleConfigurationError,
      },
      options,
    );
  }

  /**
   * Update File System Protection
   *
   * @remarks
   * Updates protection on the file system. This operation requires permissions for the
   * elasticfilesystem:UpdateFileSystemProtection action.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateFileSystemProtectionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEfsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateFileSystemProtection(
    request: Operations.UpdateFileSystemProtectionRequest,
    options?: RequestOptions,
  ): ApiPromise<FileSystemProtectionDescription, Operations.UpdateFileSystemProtectionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/2015-02-01/file-systems/{FileSystemId}/protection"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "FileSystemId", value: request.fileSystemId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => fileSystemsProtection201521RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: fileSystemProtectionDescriptionSchema },
        errorFactory: Operations.UpdateFileSystemProtectionError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type CreateReplicationConfigurationRequest = {
    /**
     * Specifies the Amazon EFS file system that you want to replicate. This file system cannot
     * already be a source or destination file system in another replication configuration.
     */
    sourceFileSystemId: string;
    body?: FileSystemsReplicationConfiguration201521Request;
  };

  export class CreateReplicationConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"badRequest", BadRequest>
      | Declared<"conflictException", ConflictException>
      | Declared<"fileSystemLimitExceeded", FileSystemLimitExceeded>
      | Declared<"fileSystemNotFound", FileSystemNotFound>
      | Declared<"insufficientThroughputCapacity", InsufficientThroughputCapacity>
      | Declared<"internalServerError", InternalServerError>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateReplicationConfigurationError> = [
      { on: 400, kind: "badRequest", decode: { kind: "json", schema: badRequestSchema } },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 403,
        kind: "fileSystemLimitExceeded",
        decode: { kind: "json", schema: fileSystemLimitExceededSchema },
      },
      { on: 404, kind: "fileSystemNotFound", decode: { kind: "json", schema: fileSystemNotFoundSchema } },
      {
        on: 503,
        kind: "insufficientThroughputCapacity",
        decode: { kind: "json", schema: insufficientThroughputCapacitySchema },
      },
      { on: 500, kind: "internalServerError", decode: { kind: "json", schema: internalServerErrorSchema } },
    ];
  }

  export type CreateTagsRequest = {
    /**
     * The ID of the file system whose tags you want to modify (String). This operation modifies the
     * tags only, not the file system.
     */
    fileSystemId: string;
    body?: CreateTags201521Request;
  };

  export class CreateTagsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequest", BadRequest>
      | Declared<"fileSystemNotFound", FileSystemNotFound>
      | Declared<"internalServerError", InternalServerError>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateTagsError> = [
      { on: 400, kind: "badRequest", decode: { kind: "json", schema: badRequestSchema } },
      { on: 404, kind: "fileSystemNotFound", decode: { kind: "json", schema: fileSystemNotFoundSchema } },
      { on: 500, kind: "internalServerError", decode: { kind: "json", schema: internalServerErrorSchema } },
    ];
  }

  export type DeleteReplicationConfigurationRequest = {
    /** The ID of the source file system in the replication configuration. */
    sourceFileSystemId: string;
    /**
     * When replicating across Amazon Web Services accounts or across Amazon Web Services Regions,
     * Amazon EFS deletes the replication configuration from both the source and destination account
     * or Region (ALL_CONFIGURATIONS) by default. If there's a configuration or permissions issue
     * that prevents Amazon EFS from deleting the replication configuration from both sides, you can
     * use the LOCAL_CONFIGURATION_ONLY mode to delete the replication configuration from only the
     * local side (the account or Region from which the delete is performed). Only use the
     * LOCAL_CONFIGURATION_ONLY mode in the case that Amazon
     */
    deletionMode?: DeletionMode;
  };

  export class DeleteReplicationConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"badRequest", BadRequest>
      | Declared<"fileSystemNotFound", FileSystemNotFound>
      | Declared<"internalServerError", InternalServerError>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteReplicationConfigurationError> = [
      { on: 400, kind: "badRequest", decode: { kind: "json", schema: badRequestSchema } },
      { on: 404, kind: "fileSystemNotFound", decode: { kind: "json", schema: fileSystemNotFoundSchema } },
      { on: 500, kind: "internalServerError", decode: { kind: "json", schema: internalServerErrorSchema } },
    ];
  }

  export type DeleteTagsRequest = {
    /** The ID of the file system whose tags you want to delete (String). */
    fileSystemId: string;
    body?: DeleteTags201521Request;
  };

  export class DeleteTagsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequest", BadRequest>
      | Declared<"fileSystemNotFound", FileSystemNotFound>
      | Declared<"internalServerError", InternalServerError>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteTagsError> = [
      { on: 400, kind: "badRequest", decode: { kind: "json", schema: badRequestSchema } },
      { on: 404, kind: "fileSystemNotFound", decode: { kind: "json", schema: fileSystemNotFoundSchema } },
      { on: 500, kind: "internalServerError", decode: { kind: "json", schema: internalServerErrorSchema } },
    ];
  }

  export class DescribeAccountPreferencesError extends ApiError {
    declare readonly payload: Declared<"internalServerError", InternalServerError> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAccountPreferencesError> = [
      { on: 500, kind: "internalServerError", decode: { kind: "json", schema: internalServerErrorSchema } },
    ];
  }

  export type DescribeBackupPolicyRequest = {
    /** Specifies which EFS file system for which to retrieve the BackupPolicy. */
    fileSystemId: string;
  };

  export class DescribeBackupPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"badRequest", BadRequest>
      | Declared<"fileSystemNotFound", FileSystemNotFound>
      | Declared<"internalServerError", InternalServerError>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeBackupPolicyError> = [
      { on: 400, kind: "badRequest", decode: { kind: "json", schema: badRequestSchema } },
      { on: 404, kind: "fileSystemNotFound", decode: { kind: "json", schema: fileSystemNotFoundSchema } },
      { on: 500, kind: "internalServerError", decode: { kind: "json", schema: internalServerErrorSchema } },
    ];
  }

  export type DescribeLifecycleConfigurationRequest = {
    /**
     * The ID of the file system whose LifecycleConfiguration object you want to retrieve (String).
     */
    fileSystemId: string;
  };

  export class DescribeLifecycleConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"badRequest", BadRequest>
      | Declared<"fileSystemNotFound", FileSystemNotFound>
      | Declared<"internalServerError", InternalServerError>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeLifecycleConfigurationError> = [
      { on: 400, kind: "badRequest", decode: { kind: "json", schema: badRequestSchema } },
      { on: 404, kind: "fileSystemNotFound", decode: { kind: "json", schema: fileSystemNotFoundSchema } },
      { on: 500, kind: "internalServerError", decode: { kind: "json", schema: internalServerErrorSchema } },
    ];
  }

  export type DescribeMountTargetSecurityGroupsRequest = {
    /** The ID of the mount target whose security groups you want to retrieve. */
    mountTargetId: string;
  };

  export class DescribeMountTargetSecurityGroupsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequest", BadRequest>
      | Declared<"incorrectMountTargetState", IncorrectMountTargetState>
      | Declared<"internalServerError", InternalServerError>
      | Declared<"mountTargetNotFound", MountTargetNotFound>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeMountTargetSecurityGroupsError> = [
      { on: 400, kind: "badRequest", decode: { kind: "json", schema: badRequestSchema } },
      {
        on: 409,
        kind: "incorrectMountTargetState",
        decode: { kind: "json", schema: incorrectMountTargetStateSchema },
      },
      { on: 500, kind: "internalServerError", decode: { kind: "json", schema: internalServerErrorSchema } },
      { on: 404, kind: "mountTargetNotFound", decode: { kind: "json", schema: mountTargetNotFoundSchema } },
    ];
  }

  export type DescribeTagsRequest = {
    /** The ID of the file system whose tag set you want to retrieve. */
    fileSystemId: string;
    /**
     * (Optional) The maximum number of file system tags to return in the response. Currently, this
     * number is automatically set to 100, and other values are ignored. The response is paginated
     * at 100 per page if you have more than 100 tags.
     */
    maxItems?: number;
    /**
     * (Optional) An opaque pagination token returned from a previous DescribeTags operation
     * (String). If present, it specifies to continue the list from where the previous call left
     * off.
     */
    marker?: string;
  };

  export class DescribeTagsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequest", BadRequest>
      | Declared<"fileSystemNotFound", FileSystemNotFound>
      | Declared<"internalServerError", InternalServerError>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeTagsError> = [
      { on: 400, kind: "badRequest", decode: { kind: "json", schema: badRequestSchema } },
      { on: 404, kind: "fileSystemNotFound", decode: { kind: "json", schema: fileSystemNotFoundSchema } },
      { on: 500, kind: "internalServerError", decode: { kind: "json", schema: internalServerErrorSchema } },
    ];
  }

  export type ModifyMountTargetSecurityGroupsRequest = {
    /** The ID of the mount target whose security groups you want to modify. */
    mountTargetId: string;
    body?: MountTargetsSecurityGroups201521Request;
  };

  export class ModifyMountTargetSecurityGroupsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequest", BadRequest>
      | Declared<"incorrectMountTargetState", IncorrectMountTargetState>
      | Declared<"internalServerError", InternalServerError>
      | Declared<"mountTargetNotFound", MountTargetNotFound>
      | Undeclared;

    static readonly errors: ErrorDecoders<ModifyMountTargetSecurityGroupsError> = [
      { on: 400, kind: "badRequest", decode: { kind: "json", schema: badRequestSchema } },
      {
        on: 409,
        kind: "incorrectMountTargetState",
        decode: { kind: "json", schema: incorrectMountTargetStateSchema },
      },
      { on: 500, kind: "internalServerError", decode: { kind: "json", schema: internalServerErrorSchema } },
      { on: 404, kind: "mountTargetNotFound", decode: { kind: "json", schema: mountTargetNotFoundSchema } },
    ];
  }

  export type PutAccountPreferencesRequest = {
    body?: AccountPreferences201521Request;
  };

  export class PutAccountPreferencesError extends ApiError {
    declare readonly payload:
      | Declared<"badRequest", BadRequest>
      | Declared<"internalServerError", InternalServerError>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutAccountPreferencesError> = [
      { on: 400, kind: "badRequest", decode: { kind: "json", schema: badRequestSchema } },
      { on: 500, kind: "internalServerError", decode: { kind: "json", schema: internalServerErrorSchema } },
    ];
  }

  export type PutBackupPolicyRequest = {
    /** Specifies which EFS file system to update the backup policy for. */
    fileSystemId: string;
    body?: FileSystemsBackupPolicy201521Request;
  };

  export class PutBackupPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"badRequest", BadRequest>
      | Declared<"fileSystemNotFound", FileSystemNotFound>
      | Declared<"incorrectFileSystemLifeCycleState", IncorrectFileSystemLifeCycleState>
      | Declared<"internalServerError", InternalServerError>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutBackupPolicyError> = [
      { on: 400, kind: "badRequest", decode: { kind: "json", schema: badRequestSchema } },
      { on: 404, kind: "fileSystemNotFound", decode: { kind: "json", schema: fileSystemNotFoundSchema } },
      {
        on: 409,
        kind: "incorrectFileSystemLifeCycleState",
        decode: { kind: "json", schema: incorrectFileSystemLifeCycleStateSchema },
      },
      { on: 500, kind: "internalServerError", decode: { kind: "json", schema: internalServerErrorSchema } },
    ];
  }

  export type PutLifecycleConfigurationRequest = {
    /**
     * The ID of the file system for which you are creating the LifecycleConfiguration object
     * (String).
     */
    fileSystemId: string;
    body?: FileSystemsLifecycleConfiguration201521Request;
  };

  export class PutLifecycleConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"badRequest", BadRequest>
      | Declared<"fileSystemNotFound", FileSystemNotFound>
      | Declared<"incorrectFileSystemLifeCycleState", IncorrectFileSystemLifeCycleState>
      | Declared<"internalServerError", InternalServerError>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutLifecycleConfigurationError> = [
      { on: 400, kind: "badRequest", decode: { kind: "json", schema: badRequestSchema } },
      { on: 404, kind: "fileSystemNotFound", decode: { kind: "json", schema: fileSystemNotFoundSchema } },
      {
        on: 409,
        kind: "incorrectFileSystemLifeCycleState",
        decode: { kind: "json", schema: incorrectFileSystemLifeCycleStateSchema },
      },
      { on: 500, kind: "internalServerError", decode: { kind: "json", schema: internalServerErrorSchema } },
    ];
  }

  export type UpdateFileSystemProtectionRequest = {
    /** The ID of the file system to update. */
    fileSystemId: string;
    body?: FileSystemsProtection201521Request;
  };

  export class UpdateFileSystemProtectionError extends ApiError {
    declare readonly payload:
      | Declared<"badRequest", BadRequest>
      | Declared<"fileSystemNotFound", FileSystemNotFound>
      | Declared<"incorrectFileSystemLifeCycleState", IncorrectFileSystemLifeCycleState>
      | Declared<"insufficientThroughputCapacity", InsufficientThroughputCapacity>
      | Declared<"internalServerError", InternalServerError>
      | Declared<"tooManyRequests", TooManyRequests>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFileSystemProtectionError> = [
      { on: 400, kind: "badRequest", decode: { kind: "json", schema: badRequestSchema } },
      { on: 404, kind: "fileSystemNotFound", decode: { kind: "json", schema: fileSystemNotFoundSchema } },
      {
        on: 409,
        kind: "incorrectFileSystemLifeCycleState",
        decode: { kind: "json", schema: incorrectFileSystemLifeCycleStateSchema },
      },
      {
        on: 503,
        kind: "insufficientThroughputCapacity",
        decode: { kind: "json", schema: insufficientThroughputCapacitySchema },
      },
      { on: 500, kind: "internalServerError", decode: { kind: "json", schema: internalServerErrorSchema } },
      { on: 429, kind: "tooManyRequests", decode: { kind: "json", schema: tooManyRequestsSchema } },
    ];
  }
}
