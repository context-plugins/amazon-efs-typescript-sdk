<!-- Generated file — do not edit; regenerated with the SDK. -->

# Filesystems — operations

Accessor: `client.filesystems` · Source: `src/resources/filesystems.ts` · 5 operations · Request and error types: namespace `Filesystems`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-efs`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createFileSystem

- **Signature**: `createFileSystem(request?: Filesystems.CreateFileSystemRequest, options?: RequestOptions): ApiPromise<FileSystemDescription, Filesystems.CreateFileSystemError>`
- **Wire**: `POST /2015-02-01/file-systems`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FileSystemDescription`
- **Error**: `AmazonEfsError` with `kind: "api"`, an instance of `Filesystems.CreateFileSystemError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequest"` [400] `BadRequest` · `"fileSystemAlreadyExists"` [409] `FileSystemAlreadyExists` · `"fileSystemLimitExceeded"` [403] `FileSystemLimitExceeded` · `"insufficientThroughputCapacity"` [503] `InsufficientThroughputCapacity` · `"internalServerError"` [500] `InternalServerError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Filesystems.CreateFileSystemRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `FileSystems201521Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FileSystems201521Request` | `fileSystems201521RequestSchema` | `src/models/file-systems201521-request.ts` |
| `FileSystemDescription` | `fileSystemDescriptionSchema` | `src/models/file-system-description.ts` |
| `BadRequest` | `badRequestSchema` | `src/models/bad-request.ts` |
| `FileSystemAlreadyExists` | `fileSystemAlreadyExistsSchema` | `src/models/file-system-already-exists.ts` |
| `FileSystemLimitExceeded` | `fileSystemLimitExceededSchema` | `src/models/file-system-limit-exceeded.ts` |
| `InsufficientThroughputCapacity` | `insufficientThroughputCapacitySchema` | `src/models/insufficient-throughput-capacity.ts` |
| `InternalServerError` | `internalServerErrorSchema` | `src/models/internal-server-error.ts` |

### deleteFileSystem

- **Signature**: `deleteFileSystem(request: Filesystems.DeleteFileSystemRequest, options?: RequestOptions): ApiPromise<string, Filesystems.DeleteFileSystemError>`
- **Wire**: `DELETE /2015-02-01/file-systems/{FileSystemId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonEfsError` with `kind: "api"`, an instance of `Filesystems.DeleteFileSystemError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequest"` [400] `BadRequest` · `"fileSystemInUse"` [409] `FileSystemInUse` · `"fileSystemNotFound"` [404] `FileSystemNotFound` · `"internalServerError"` [500] `InternalServerError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Filesystems.DeleteFileSystemRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `fileSystemId` | `path` | `FileSystemId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequest` | `badRequestSchema` | `src/models/bad-request.ts` |
| `FileSystemInUse` | `fileSystemInUseSchema` | `src/models/file-system-in-use.ts` |
| `FileSystemNotFound` | `fileSystemNotFoundSchema` | `src/models/file-system-not-found.ts` |
| `InternalServerError` | `internalServerErrorSchema` | `src/models/internal-server-error.ts` |

### describeFileSystems

- **Signature**: `describeFileSystems(request?: Filesystems.DescribeFileSystemsRequest, options?: RequestOptions): ApiPromise<DescribeFileSystemsResponse, Filesystems.DescribeFileSystemsError>`
- **Wire**: `GET /2015-02-01/file-systems`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeFileSystemsResponse`
- **Error**: `AmazonEfsError` with `kind: "api"`, an instance of `Filesystems.DescribeFileSystemsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequest"` [400] `BadRequest` · `"fileSystemNotFound"` [404] `FileSystemNotFound` · `"internalServerError"` [500] `InternalServerError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Filesystems.DescribeFileSystemsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `maxItems` | `query` | `MaxItems` | `number` | no |
| `marker` | `query` | `Marker` | `string` | no |
| `creationToken` | `query` | `CreationToken` | `string` | no |
| `fileSystemId` | `query` | `FileSystemId` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeFileSystemsResponse` | `describeFileSystemsResponseSchema` | `src/models/describe-file-systems-response.ts` |
| `BadRequest` | `badRequestSchema` | `src/models/bad-request.ts` |
| `FileSystemNotFound` | `fileSystemNotFoundSchema` | `src/models/file-system-not-found.ts` |
| `InternalServerError` | `internalServerErrorSchema` | `src/models/internal-server-error.ts` |

### describeReplicationConfigurations

- **Signature**: `describeReplicationConfigurations(request?: Filesystems.DescribeReplicationConfigurationsRequest, options?: RequestOptions): ApiPromise<DescribeReplicationConfigurationsResponse, Filesystems.DescribeReplicationConfigurationsError>`
- **Wire**: `GET /2015-02-01/file-systems/replication-configurations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeReplicationConfigurationsResponse`
- **Error**: `AmazonEfsError` with `kind: "api"`, an instance of `Filesystems.DescribeReplicationConfigurationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequest"` [400] `BadRequest` · `"fileSystemNotFound"` [404] `FileSystemNotFound` · `"internalServerError"` [500] `InternalServerError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Filesystems.DescribeReplicationConfigurationsRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `fileSystemId` | `query` | `FileSystemId` | `string` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |
| `maxResults` | `query` | `MaxResults` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeReplicationConfigurationsResponse` | `describeReplicationConfigurationsResponseSchema` | `src/models/describe-replication-configurations-response.ts` |
| `BadRequest` | `badRequestSchema` | `src/models/bad-request.ts` |
| `FileSystemNotFound` | `fileSystemNotFoundSchema` | `src/models/file-system-not-found.ts` |
| `InternalServerError` | `internalServerErrorSchema` | `src/models/internal-server-error.ts` |

### updateFileSystem

- **Signature**: `updateFileSystem(request: Filesystems.UpdateFileSystemRequest, options?: RequestOptions): ApiPromise<FileSystemDescription, Filesystems.UpdateFileSystemError>`
- **Wire**: `PUT /2015-02-01/file-systems/{FileSystemId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FileSystemDescription`
- **Error**: `AmazonEfsError` with `kind: "api"`, an instance of `Filesystems.UpdateFileSystemError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequest"` [400] `BadRequest` · `"fileSystemNotFound"` [404] `FileSystemNotFound` · `"incorrectFileSystemLifeCycleState"` [409] `IncorrectFileSystemLifeCycleState` · `"insufficientThroughputCapacity"` [503] `InsufficientThroughputCapacity` · `"internalServerError"` [500] `InternalServerError` · `"tooManyRequests"` [429] `TooManyRequests` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Filesystems.UpdateFileSystemRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `fileSystemId` | `path` | `FileSystemId` | `string` | yes |
| `body` | `body` | — | `FileSystems201521RequestUpdateFileSystem` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FileSystems201521RequestUpdateFileSystem` | `fileSystems201521RequestUpdateFileSystemSchema` | `src/models/file-systems201521-request-update-file-system.ts` |
| `FileSystemDescription` | `fileSystemDescriptionSchema` | `src/models/file-system-description.ts` |
| `BadRequest` | `badRequestSchema` | `src/models/bad-request.ts` |
| `FileSystemNotFound` | `fileSystemNotFoundSchema` | `src/models/file-system-not-found.ts` |
| `IncorrectFileSystemLifeCycleState` | `incorrectFileSystemLifeCycleStateSchema` | `src/models/incorrect-file-system-life-cycle-state.ts` |
| `InsufficientThroughputCapacity` | `insufficientThroughputCapacitySchema` | `src/models/insufficient-throughput-capacity.ts` |
| `InternalServerError` | `internalServerErrorSchema` | `src/models/internal-server-error.ts` |
| `TooManyRequests` | `tooManyRequestsSchema` | `src/models/too-many-requests.ts` |

