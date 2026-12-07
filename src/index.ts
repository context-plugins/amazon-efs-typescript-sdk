export { AmazonEfsClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { AccessPoints } from "./resources/access-points.js";
export { Filesystems } from "./resources/filesystems.js";
export { MountTargets } from "./resources/mount-targets.js";
export { Operations } from "./resources/operations.js";
export { Policy } from "./resources/policy.js";
export { ResourceTags } from "./resources/resource-tags.js";

export {
  accessPoints201521RequestSchema,
  type AccessPoints201521Request,
} from "./models/access-points201521-request.js";
export {
  accessPointAlreadyExistsSchema,
  type AccessPointAlreadyExists,
} from "./models/access-point-already-exists.js";
export {
  accessPointAlreadyExistsErrorSchema,
  type AccessPointAlreadyExistsError,
} from "./models/access-point-already-exists-error.js";
export {
  accessPointDescriptionSchema,
  type AccessPointDescription,
} from "./models/access-point-description.js";
export {
  accessPointLimitExceededSchema,
  type AccessPointLimitExceeded,
} from "./models/access-point-limit-exceeded.js";
export {
  accessPointLimitExceededErrorSchema,
  type AccessPointLimitExceededError,
} from "./models/access-point-limit-exceeded-error.js";
export { accessPointNotFoundSchema, type AccessPointNotFound } from "./models/access-point-not-found.js";
export {
  accessPointNotFoundErrorSchema,
  type AccessPointNotFoundError,
} from "./models/access-point-not-found-error.js";
export {
  accountPreferences201521RequestSchema,
  type AccountPreferences201521Request,
} from "./models/account-preferences201521-request.js";
export {
  availabilityZonesMismatchSchema,
  type AvailabilityZonesMismatch,
} from "./models/availability-zones-mismatch.js";
export {
  availabilityZonesMismatchErrorSchema,
  type AvailabilityZonesMismatchError,
} from "./models/availability-zones-mismatch-error.js";
export { backupPolicySchema, type BackupPolicy } from "./models/backup-policy.js";
export {
  backupPolicyDescriptionSchema,
  type BackupPolicyDescription,
} from "./models/backup-policy-description.js";
export { badRequestSchema, type BadRequest } from "./models/bad-request.js";
export { badRequestErrorSchema, type BadRequestError } from "./models/bad-request-error.js";
export { conflictExceptionSchema, type ConflictException } from "./models/conflict-exception.js";
export {
  conflictExceptionErrorSchema,
  type ConflictExceptionError,
} from "./models/conflict-exception-error.js";
export {
  createTags201521RequestSchema,
  type CreateTags201521Request,
} from "./models/create-tags201521-request.js";
export { creationInfoSchema, type CreationInfo } from "./models/creation-info.js";
export {
  deleteTags201521RequestSchema,
  type DeleteTags201521Request,
} from "./models/delete-tags201521-request.js";
export { dependencyTimeoutSchema, type DependencyTimeout } from "./models/dependency-timeout.js";
export {
  dependencyTimeoutErrorSchema,
  type DependencyTimeoutError,
} from "./models/dependency-timeout-error.js";
export {
  describeAccessPointsResponseSchema,
  type DescribeAccessPointsResponse,
} from "./models/describe-access-points-response.js";
export {
  describeAccountPreferencesResponseSchema,
  type DescribeAccountPreferencesResponse,
} from "./models/describe-account-preferences-response.js";
export {
  describeFileSystemsResponseSchema,
  type DescribeFileSystemsResponse,
} from "./models/describe-file-systems-response.js";
export {
  describeMountTargetSecurityGroupsResponseSchema,
  type DescribeMountTargetSecurityGroupsResponse,
} from "./models/describe-mount-target-security-groups-response.js";
export {
  describeMountTargetsResponseSchema,
  type DescribeMountTargetsResponse,
} from "./models/describe-mount-targets-response.js";
export {
  describeReplicationConfigurationsResponseSchema,
  type DescribeReplicationConfigurationsResponse,
} from "./models/describe-replication-configurations-response.js";
export { describeTagsResponseSchema, type DescribeTagsResponse } from "./models/describe-tags-response.js";
export { destinationSchema, type Destination } from "./models/destination.js";
export { destinationToCreateSchema, type DestinationToCreate } from "./models/destination-to-create.js";
export {
  destinationAmazonElasticFileSystemOperationsApiSchema,
  type DestinationAmazonElasticFileSystemOperationsApi,
} from "./models/destination-amazon-elastic-file-system-operations-api.js";
export {
  fileSystems201521RequestSchema,
  type FileSystems201521Request,
} from "./models/file-systems201521-request.js";
export {
  fileSystems201521RequestUpdateFileSystemSchema,
  type FileSystems201521RequestUpdateFileSystem,
} from "./models/file-systems201521-request-update-file-system.js";
export {
  fileSystemsBackupPolicy201521RequestSchema,
  type FileSystemsBackupPolicy201521Request,
} from "./models/file-systems-backup-policy201521-request.js";
export {
  fileSystemsLifecycleConfiguration201521RequestSchema,
  type FileSystemsLifecycleConfiguration201521Request,
} from "./models/file-systems-lifecycle-configuration201521-request.js";
export {
  fileSystemsPolicy201521RequestSchema,
  type FileSystemsPolicy201521Request,
} from "./models/file-systems-policy201521-request.js";
export {
  fileSystemsProtection201521RequestSchema,
  type FileSystemsProtection201521Request,
} from "./models/file-systems-protection201521-request.js";
export {
  fileSystemsReplicationConfiguration201521RequestSchema,
  type FileSystemsReplicationConfiguration201521Request,
} from "./models/file-systems-replication-configuration201521-request.js";
export {
  fileSystemAlreadyExistsSchema,
  type FileSystemAlreadyExists,
} from "./models/file-system-already-exists.js";
export {
  fileSystemAlreadyExistsErrorSchema,
  type FileSystemAlreadyExistsError,
} from "./models/file-system-already-exists-error.js";
export { fileSystemDescriptionSchema, type FileSystemDescription } from "./models/file-system-description.js";
export { fileSystemInUseSchema, type FileSystemInUse } from "./models/file-system-in-use.js";
export { fileSystemInUseErrorSchema, type FileSystemInUseError } from "./models/file-system-in-use-error.js";
export {
  fileSystemLimitExceededSchema,
  type FileSystemLimitExceeded,
} from "./models/file-system-limit-exceeded.js";
export {
  fileSystemLimitExceededErrorSchema,
  type FileSystemLimitExceededError,
} from "./models/file-system-limit-exceeded-error.js";
export { fileSystemNotFoundSchema, type FileSystemNotFound } from "./models/file-system-not-found.js";
export {
  fileSystemNotFoundErrorSchema,
  type FileSystemNotFoundError,
} from "./models/file-system-not-found-error.js";
export {
  fileSystemPolicyDescriptionSchema,
  type FileSystemPolicyDescription,
} from "./models/file-system-policy-description.js";
export {
  fileSystemProtectionDescriptionSchema,
  type FileSystemProtectionDescription,
} from "./models/file-system-protection-description.js";
export { fileSystemSizeSchema, type FileSystemSize } from "./models/file-system-size.js";
export {
  incorrectFileSystemLifeCycleStateSchema,
  type IncorrectFileSystemLifeCycleState,
} from "./models/incorrect-file-system-life-cycle-state.js";
export {
  incorrectFileSystemLifeCycleStateErrorSchema,
  type IncorrectFileSystemLifeCycleStateError,
} from "./models/incorrect-file-system-life-cycle-state-error.js";
export {
  incorrectMountTargetStateSchema,
  type IncorrectMountTargetState,
} from "./models/incorrect-mount-target-state.js";
export {
  incorrectMountTargetStateErrorSchema,
  type IncorrectMountTargetStateError,
} from "./models/incorrect-mount-target-state-error.js";
export {
  insufficientThroughputCapacitySchema,
  type InsufficientThroughputCapacity,
} from "./models/insufficient-throughput-capacity.js";
export {
  insufficientThroughputCapacityErrorSchema,
  type InsufficientThroughputCapacityError,
} from "./models/insufficient-throughput-capacity-error.js";
export { internalServerErrorSchema, type InternalServerError } from "./models/internal-server-error.js";
export {
  internalServerErrorErrorSchema,
  type InternalServerErrorError,
} from "./models/internal-server-error-error.js";
export { IpAddressType, ipAddressTypeSchema } from "./models/ip-address-type.js";
export { LifeCycleState, lifeCycleStateSchema } from "./models/life-cycle-state.js";
export {
  LifeCycleStateAmazonElasticFileSystemFilesystemsApi,
  lifeCycleStateAmazonElasticFileSystemFilesystemsApiSchema,
} from "./models/life-cycle-state-amazon-elastic-file-system-filesystems-api.js";
export {
  LifeCycleStateAmazonElasticFileSystemMountTargetsApi,
  lifeCycleStateAmazonElasticFileSystemMountTargetsApiSchema,
} from "./models/life-cycle-state-amazon-elastic-file-system-mount-targets-api.js";
export {
  lifecycleConfigurationDescriptionSchema,
  type LifecycleConfigurationDescription,
} from "./models/lifecycle-configuration-description.js";
export { lifecyclePolicySchema, type LifecyclePolicy } from "./models/lifecycle-policy.js";
export {
  listTagsForResourceResponseSchema,
  type ListTagsForResourceResponse,
} from "./models/list-tags-for-resource-response.js";
export {
  mountTargets201521RequestSchema,
  type MountTargets201521Request,
} from "./models/mount-targets201521-request.js";
export {
  mountTargetsSecurityGroups201521RequestSchema,
  type MountTargetsSecurityGroups201521Request,
} from "./models/mount-targets-security-groups201521-request.js";
export {
  mountTargetDescriptionSchema,
  type MountTargetDescription,
} from "./models/mount-target-description.js";
export { mountTargetNotFoundSchema, type MountTargetNotFound } from "./models/mount-target-not-found.js";
export {
  mountTargetNotFoundErrorSchema,
  type MountTargetNotFoundError,
} from "./models/mount-target-not-found-error.js";
export { PerformanceMode, performanceModeSchema } from "./models/performance-mode.js";
export {
  PerformanceModeFileSystems201521Request,
  performanceModeFileSystems201521RequestSchema,
} from "./models/performance-mode-file-systems201521-request.js";
export { posixUserSchema, type PosixUser } from "./models/posix-user.js";
export {
  putAccountPreferencesResponseSchema,
  type PutAccountPreferencesResponse,
} from "./models/put-account-preferences-response.js";
export {
  replicationConfigurationDescriptionSchema,
  type ReplicationConfigurationDescription,
} from "./models/replication-configuration-description.js";
export {
  ReplicationOverwriteProtection,
  replicationOverwriteProtectionSchema,
} from "./models/replication-overwrite-protection.js";
export {
  ReplicationOverwriteProtectionFileSystemsProtection201521Request,
  replicationOverwriteProtectionFileSystemsProtection201521RequestSchema,
} from "./models/replication-overwrite-protection-file-systems-protection201521-request.js";
export { Resource, resourceSchema } from "./models/resource.js";
export {
  resourceTags201521RequestSchema,
  type ResourceTags201521Request,
} from "./models/resource-tags201521-request.js";
export { resourceIdPreferenceSchema, type ResourceIdPreference } from "./models/resource-id-preference.js";
export { ResourceIdType, resourceIdTypeSchema } from "./models/resource-id-type.js";
export {
  ResourceIdTypeAccountPreferences201521Request,
  resourceIdTypeAccountPreferences201521RequestSchema,
} from "./models/resource-id-type-account-preferences201521-request.js";
export { rootDirectorySchema, type RootDirectory } from "./models/root-directory.js";
export { Status, statusSchema } from "./models/status.js";
export {
  StatusAmazonElasticFileSystemOperationsApi,
  statusAmazonElasticFileSystemOperationsApiSchema,
} from "./models/status-amazon-elastic-file-system-operations-api.js";
export { StatusDestination, statusDestinationSchema } from "./models/status-destination.js";
export { tagSchema, type Tag } from "./models/tag.js";
export { throttlingExceptionSchema, type ThrottlingException } from "./models/throttling-exception.js";
export {
  throttlingExceptionErrorSchema,
  type ThrottlingExceptionError,
} from "./models/throttling-exception-error.js";
export { ThroughputMode, throughputModeSchema } from "./models/throughput-mode.js";
export {
  ThroughputModeFileSystems201521Request,
  throughputModeFileSystems201521RequestSchema,
} from "./models/throughput-mode-file-systems201521-request.js";
export {
  ThroughputModeFileSystems201521RequestUpdateFileSystem,
  throughputModeFileSystems201521RequestUpdateFileSystemSchema,
} from "./models/throughput-mode-file-systems201521-request-update-file-system.js";
export { tooManyRequestsSchema, type TooManyRequests } from "./models/too-many-requests.js";
export { tooManyRequestsErrorSchema, type TooManyRequestsError } from "./models/too-many-requests-error.js";
export { TransitionToArchive, transitionToArchiveSchema } from "./models/transition-to-archive.js";
export { TransitionToIa, transitionToIaSchema } from "./models/transition-to-ia.js";
export {
  TransitionToPrimaryStorageClass,
  transitionToPrimaryStorageClassSchema,
} from "./models/transition-to-primary-storage-class.js";
export { DeletionMode, deletionModeSchema } from "./models/deletion-mode.js";

export {
  CoreError as AmazonEfsError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
