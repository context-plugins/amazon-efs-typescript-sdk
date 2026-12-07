<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 14 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-efs`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createReplicationConfiguration

- **Signature**: `createReplicationConfiguration(request: Operations.CreateReplicationConfigurationRequest, options?: RequestOptions): ApiPromise<ReplicationConfigurationDescription, Operations.CreateReplicationConfigurationError>`
- **Wire**: `POST /2015-02-01/file-systems/{SourceFileSystemId}/replication-configuration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ReplicationConfigurationDescription`
- **Error**: `AmazonEfsError` with `kind: "api"`, an instance of `Operations.CreateReplicationConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequest"` [400] `BadRequest` · `"conflictException"` [409] `ConflictException` · `"fileSystemLimitExceeded"` [403] `FileSystemLimitExceeded` · `"fileSystemNotFound"` [404] `FileSystemNotFound` · `"insufficientThroughputCapacity"` [503] `InsufficientThroughputCapacity` · `"internalServerError"` [500] `InternalServerError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateReplicationConfigurationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `sourceFileSystemId` | `path` | `SourceFileSystemId` | `string` | yes |
| `body` | `body` | — | `FileSystemsReplicationConfiguration201521Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FileSystemsReplicationConfiguration201521Request` | `fileSystemsReplicationConfiguration201521RequestSchema` | `src/models/file-systems-replication-configuration201521-request.ts` |
| `ReplicationConfigurationDescription` | `replicationConfigurationDescriptionSchema` | `src/models/replication-configuration-description.ts` |
| `BadRequest` | `badRequestSchema` | `src/models/bad-request.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `FileSystemLimitExceeded` | `fileSystemLimitExceededSchema` | `src/models/file-system-limit-exceeded.ts` |
| `FileSystemNotFound` | `fileSystemNotFoundSchema` | `src/models/file-system-not-found.ts` |
| `InsufficientThroughputCapacity` | `insufficientThroughputCapacitySchema` | `src/models/insufficient-throughput-capacity.ts` |
| `InternalServerError` | `internalServerErrorSchema` | `src/models/internal-server-error.ts` |

### createTags

- **Signature**: `createTags(request: Operations.CreateTagsRequest, options?: RequestOptions): ApiPromise<string, Operations.CreateTagsError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `POST /2015-02-01/create-tags/{FileSystemId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonEfsError` with `kind: "api"`, an instance of `Operations.CreateTagsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequest"` [400] `BadRequest` · `"fileSystemNotFound"` [404] `FileSystemNotFound` · `"internalServerError"` [500] `InternalServerError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateTagsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `fileSystemId` | `path` | `FileSystemId` | `string` | yes |
| `body` | `body` | — | `CreateTags201521Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateTags201521Request` | `createTags201521RequestSchema` | `src/models/create-tags201521-request.ts` |
| `BadRequest` | `badRequestSchema` | `src/models/bad-request.ts` |
| `FileSystemNotFound` | `fileSystemNotFoundSchema` | `src/models/file-system-not-found.ts` |
| `InternalServerError` | `internalServerErrorSchema` | `src/models/internal-server-error.ts` |

### deleteReplicationConfiguration

- **Signature**: `deleteReplicationConfiguration(request: Operations.DeleteReplicationConfigurationRequest, options?: RequestOptions): ApiPromise<string, Operations.DeleteReplicationConfigurationError>`
- **Wire**: `DELETE /2015-02-01/file-systems/{SourceFileSystemId}/replication-configuration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonEfsError` with `kind: "api"`, an instance of `Operations.DeleteReplicationConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequest"` [400] `BadRequest` · `"fileSystemNotFound"` [404] `FileSystemNotFound` · `"internalServerError"` [500] `InternalServerError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteReplicationConfigurationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `sourceFileSystemId` | `path` | `SourceFileSystemId` | `string` | yes |
| `deletionMode` | `query` | — | `DeletionMode` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeletionMode` | `deletionModeSchema` | `src/models/deletion-mode.ts` |
| `BadRequest` | `badRequestSchema` | `src/models/bad-request.ts` |
| `FileSystemNotFound` | `fileSystemNotFoundSchema` | `src/models/file-system-not-found.ts` |
| `InternalServerError` | `internalServerErrorSchema` | `src/models/internal-server-error.ts` |

### deleteTags

- **Signature**: `deleteTags(request: Operations.DeleteTagsRequest, options?: RequestOptions): ApiPromise<string, Operations.DeleteTagsError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `POST /2015-02-01/delete-tags/{FileSystemId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonEfsError` with `kind: "api"`, an instance of `Operations.DeleteTagsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequest"` [400] `BadRequest` · `"fileSystemNotFound"` [404] `FileSystemNotFound` · `"internalServerError"` [500] `InternalServerError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeleteTagsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `fileSystemId` | `path` | `FileSystemId` | `string` | yes |
| `body` | `body` | — | `DeleteTags201521Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteTags201521Request` | `deleteTags201521RequestSchema` | `src/models/delete-tags201521-request.ts` |
| `BadRequest` | `badRequestSchema` | `src/models/bad-request.ts` |
| `FileSystemNotFound` | `fileSystemNotFoundSchema` | `src/models/file-system-not-found.ts` |
| `InternalServerError` | `internalServerErrorSchema` | `src/models/internal-server-error.ts` |

### describeAccountPreferences

- **Signature**: `describeAccountPreferences(options?: RequestOptions): ApiPromise<DescribeAccountPreferencesResponse, Operations.DescribeAccountPreferencesError>`
- **Wire**: `GET /2015-02-01/account-preferences`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeAccountPreferencesResponse`
- **Error**: `AmazonEfsError` with `kind: "api"`, an instance of `Operations.DescribeAccountPreferencesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerError"` [500] `InternalServerError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeAccountPreferencesResponse` | `describeAccountPreferencesResponseSchema` | `src/models/describe-account-preferences-response.ts` |
| `InternalServerError` | `internalServerErrorSchema` | `src/models/internal-server-error.ts` |

### describeBackupPolicy

- **Signature**: `describeBackupPolicy(request: Operations.DescribeBackupPolicyRequest, options?: RequestOptions): ApiPromise<BackupPolicyDescription, Operations.DescribeBackupPolicyError>`
- **Wire**: `GET /2015-02-01/file-systems/{FileSystemId}/backup-policy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `BackupPolicyDescription`
- **Error**: `AmazonEfsError` with `kind: "api"`, an instance of `Operations.DescribeBackupPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequest"` [400] `BadRequest` · `"fileSystemNotFound"` [404] `FileSystemNotFound` · `"internalServerError"` [500] `InternalServerError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeBackupPolicyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `fileSystemId` | `path` | `FileSystemId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BackupPolicyDescription` | `backupPolicyDescriptionSchema` | `src/models/backup-policy-description.ts` |
| `BadRequest` | `badRequestSchema` | `src/models/bad-request.ts` |
| `FileSystemNotFound` | `fileSystemNotFoundSchema` | `src/models/file-system-not-found.ts` |
| `InternalServerError` | `internalServerErrorSchema` | `src/models/internal-server-error.ts` |

### describeLifecycleConfiguration

- **Signature**: `describeLifecycleConfiguration(request: Operations.DescribeLifecycleConfigurationRequest, options?: RequestOptions): ApiPromise<LifecycleConfigurationDescription, Operations.DescribeLifecycleConfigurationError>`
- **Wire**: `GET /2015-02-01/file-systems/{FileSystemId}/lifecycle-configuration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `LifecycleConfigurationDescription`
- **Error**: `AmazonEfsError` with `kind: "api"`, an instance of `Operations.DescribeLifecycleConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequest"` [400] `BadRequest` · `"fileSystemNotFound"` [404] `FileSystemNotFound` · `"internalServerError"` [500] `InternalServerError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeLifecycleConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `fileSystemId` | `path` | `FileSystemId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `LifecycleConfigurationDescription` | `lifecycleConfigurationDescriptionSchema` | `src/models/lifecycle-configuration-description.ts` |
| `BadRequest` | `badRequestSchema` | `src/models/bad-request.ts` |
| `FileSystemNotFound` | `fileSystemNotFoundSchema` | `src/models/file-system-not-found.ts` |
| `InternalServerError` | `internalServerErrorSchema` | `src/models/internal-server-error.ts` |

### describeMountTargetSecurityGroups

- **Signature**: `describeMountTargetSecurityGroups(request: Operations.DescribeMountTargetSecurityGroupsRequest, options?: RequestOptions): ApiPromise<DescribeMountTargetSecurityGroupsResponse, Operations.DescribeMountTargetSecurityGroupsError>`
- **Wire**: `GET /2015-02-01/mount-targets/{MountTargetId}/security-groups`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeMountTargetSecurityGroupsResponse`
- **Error**: `AmazonEfsError` with `kind: "api"`, an instance of `Operations.DescribeMountTargetSecurityGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequest"` [400] `BadRequest` · `"incorrectMountTargetState"` [409] `IncorrectMountTargetState` · `"internalServerError"` [500] `InternalServerError` · `"mountTargetNotFound"` [404] `MountTargetNotFound` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeMountTargetSecurityGroupsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `mountTargetId` | `path` | `MountTargetId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeMountTargetSecurityGroupsResponse` | `describeMountTargetSecurityGroupsResponseSchema` | `src/models/describe-mount-target-security-groups-response.ts` |
| `BadRequest` | `badRequestSchema` | `src/models/bad-request.ts` |
| `IncorrectMountTargetState` | `incorrectMountTargetStateSchema` | `src/models/incorrect-mount-target-state.ts` |
| `InternalServerError` | `internalServerErrorSchema` | `src/models/internal-server-error.ts` |
| `MountTargetNotFound` | `mountTargetNotFoundSchema` | `src/models/mount-target-not-found.ts` |

### describeTags

- **Signature**: `describeTags(request: Operations.DescribeTagsRequest, options?: RequestOptions): ApiPromise<DescribeTagsResponse, Operations.DescribeTagsError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /2015-02-01/tags/{FileSystemId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeTagsResponse`
- **Error**: `AmazonEfsError` with `kind: "api"`, an instance of `Operations.DescribeTagsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequest"` [400] `BadRequest` · `"fileSystemNotFound"` [404] `FileSystemNotFound` · `"internalServerError"` [500] `InternalServerError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeTagsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `fileSystemId` | `path` | `FileSystemId` | `string` | yes |
| `maxItems` | `query` | `MaxItems` | `number` | no |
| `marker` | `query` | `Marker` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeTagsResponse` | `describeTagsResponseSchema` | `src/models/describe-tags-response.ts` |
| `BadRequest` | `badRequestSchema` | `src/models/bad-request.ts` |
| `FileSystemNotFound` | `fileSystemNotFoundSchema` | `src/models/file-system-not-found.ts` |
| `InternalServerError` | `internalServerErrorSchema` | `src/models/internal-server-error.ts` |

### modifyMountTargetSecurityGroups

- **Signature**: `modifyMountTargetSecurityGroups(request: Operations.ModifyMountTargetSecurityGroupsRequest, options?: RequestOptions): ApiPromise<string, Operations.ModifyMountTargetSecurityGroupsError>`
- **Wire**: `PUT /2015-02-01/mount-targets/{MountTargetId}/security-groups`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonEfsError` with `kind: "api"`, an instance of `Operations.ModifyMountTargetSecurityGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequest"` [400] `BadRequest` · `"incorrectMountTargetState"` [409] `IncorrectMountTargetState` · `"internalServerError"` [500] `InternalServerError` · `"mountTargetNotFound"` [404] `MountTargetNotFound` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ModifyMountTargetSecurityGroupsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `mountTargetId` | `path` | `MountTargetId` | `string` | yes |
| `body` | `body` | — | `MountTargetsSecurityGroups201521Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MountTargetsSecurityGroups201521Request` | `mountTargetsSecurityGroups201521RequestSchema` | `src/models/mount-targets-security-groups201521-request.ts` |
| `BadRequest` | `badRequestSchema` | `src/models/bad-request.ts` |
| `IncorrectMountTargetState` | `incorrectMountTargetStateSchema` | `src/models/incorrect-mount-target-state.ts` |
| `InternalServerError` | `internalServerErrorSchema` | `src/models/internal-server-error.ts` |
| `MountTargetNotFound` | `mountTargetNotFoundSchema` | `src/models/mount-target-not-found.ts` |

### putAccountPreferences

- **Signature**: `putAccountPreferences(request?: Operations.PutAccountPreferencesRequest, options?: RequestOptions): ApiPromise<PutAccountPreferencesResponse, Operations.PutAccountPreferencesError>`
- **Wire**: `PUT /2015-02-01/account-preferences`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PutAccountPreferencesResponse`
- **Error**: `AmazonEfsError` with `kind: "api"`, an instance of `Operations.PutAccountPreferencesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequest"` [400] `BadRequest` · `"internalServerError"` [500] `InternalServerError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutAccountPreferencesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AccountPreferences201521Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccountPreferences201521Request` | `accountPreferences201521RequestSchema` | `src/models/account-preferences201521-request.ts` |
| `PutAccountPreferencesResponse` | `putAccountPreferencesResponseSchema` | `src/models/put-account-preferences-response.ts` |
| `BadRequest` | `badRequestSchema` | `src/models/bad-request.ts` |
| `InternalServerError` | `internalServerErrorSchema` | `src/models/internal-server-error.ts` |

### putBackupPolicy

- **Signature**: `putBackupPolicy(request: Operations.PutBackupPolicyRequest, options?: RequestOptions): ApiPromise<BackupPolicyDescription, Operations.PutBackupPolicyError>`
- **Wire**: `PUT /2015-02-01/file-systems/{FileSystemId}/backup-policy`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BackupPolicyDescription`
- **Error**: `AmazonEfsError` with `kind: "api"`, an instance of `Operations.PutBackupPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequest"` [400] `BadRequest` · `"fileSystemNotFound"` [404] `FileSystemNotFound` · `"incorrectFileSystemLifeCycleState"` [409] `IncorrectFileSystemLifeCycleState` · `"internalServerError"` [500] `InternalServerError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutBackupPolicyRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `fileSystemId` | `path` | `FileSystemId` | `string` | yes |
| `body` | `body` | — | `FileSystemsBackupPolicy201521Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FileSystemsBackupPolicy201521Request` | `fileSystemsBackupPolicy201521RequestSchema` | `src/models/file-systems-backup-policy201521-request.ts` |
| `BackupPolicyDescription` | `backupPolicyDescriptionSchema` | `src/models/backup-policy-description.ts` |
| `BadRequest` | `badRequestSchema` | `src/models/bad-request.ts` |
| `FileSystemNotFound` | `fileSystemNotFoundSchema` | `src/models/file-system-not-found.ts` |
| `IncorrectFileSystemLifeCycleState` | `incorrectFileSystemLifeCycleStateSchema` | `src/models/incorrect-file-system-life-cycle-state.ts` |
| `InternalServerError` | `internalServerErrorSchema` | `src/models/internal-server-error.ts` |

### putLifecycleConfiguration

- **Signature**: `putLifecycleConfiguration(request: Operations.PutLifecycleConfigurationRequest, options?: RequestOptions): ApiPromise<LifecycleConfigurationDescription, Operations.PutLifecycleConfigurationError>`
- **Wire**: `PUT /2015-02-01/file-systems/{FileSystemId}/lifecycle-configuration`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `LifecycleConfigurationDescription`
- **Error**: `AmazonEfsError` with `kind: "api"`, an instance of `Operations.PutLifecycleConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequest"` [400] `BadRequest` · `"fileSystemNotFound"` [404] `FileSystemNotFound` · `"incorrectFileSystemLifeCycleState"` [409] `IncorrectFileSystemLifeCycleState` · `"internalServerError"` [500] `InternalServerError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutLifecycleConfigurationRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `fileSystemId` | `path` | `FileSystemId` | `string` | yes |
| `body` | `body` | — | `FileSystemsLifecycleConfiguration201521Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FileSystemsLifecycleConfiguration201521Request` | `fileSystemsLifecycleConfiguration201521RequestSchema` | `src/models/file-systems-lifecycle-configuration201521-request.ts` |
| `LifecycleConfigurationDescription` | `lifecycleConfigurationDescriptionSchema` | `src/models/lifecycle-configuration-description.ts` |
| `BadRequest` | `badRequestSchema` | `src/models/bad-request.ts` |
| `FileSystemNotFound` | `fileSystemNotFoundSchema` | `src/models/file-system-not-found.ts` |
| `IncorrectFileSystemLifeCycleState` | `incorrectFileSystemLifeCycleStateSchema` | `src/models/incorrect-file-system-life-cycle-state.ts` |
| `InternalServerError` | `internalServerErrorSchema` | `src/models/internal-server-error.ts` |

### updateFileSystemProtection

- **Signature**: `updateFileSystemProtection(request: Operations.UpdateFileSystemProtectionRequest, options?: RequestOptions): ApiPromise<FileSystemProtectionDescription, Operations.UpdateFileSystemProtectionError>`
- **Wire**: `PUT /2015-02-01/file-systems/{FileSystemId}/protection`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FileSystemProtectionDescription`
- **Error**: `AmazonEfsError` with `kind: "api"`, an instance of `Operations.UpdateFileSystemProtectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequest"` [400] `BadRequest` · `"fileSystemNotFound"` [404] `FileSystemNotFound` · `"incorrectFileSystemLifeCycleState"` [409] `IncorrectFileSystemLifeCycleState` · `"insufficientThroughputCapacity"` [503] `InsufficientThroughputCapacity` · `"internalServerError"` [500] `InternalServerError` · `"tooManyRequests"` [429] `TooManyRequests` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateFileSystemProtectionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `fileSystemId` | `path` | `FileSystemId` | `string` | yes |
| `body` | `body` | — | `FileSystemsProtection201521Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FileSystemsProtection201521Request` | `fileSystemsProtection201521RequestSchema` | `src/models/file-systems-protection201521-request.ts` |
| `FileSystemProtectionDescription` | `fileSystemProtectionDescriptionSchema` | `src/models/file-system-protection-description.ts` |
| `BadRequest` | `badRequestSchema` | `src/models/bad-request.ts` |
| `FileSystemNotFound` | `fileSystemNotFoundSchema` | `src/models/file-system-not-found.ts` |
| `IncorrectFileSystemLifeCycleState` | `incorrectFileSystemLifeCycleStateSchema` | `src/models/incorrect-file-system-life-cycle-state.ts` |
| `InsufficientThroughputCapacity` | `insufficientThroughputCapacitySchema` | `src/models/insufficient-throughput-capacity.ts` |
| `InternalServerError` | `internalServerErrorSchema` | `src/models/internal-server-error.ts` |
| `TooManyRequests` | `tooManyRequestsSchema` | `src/models/too-many-requests.ts` |

