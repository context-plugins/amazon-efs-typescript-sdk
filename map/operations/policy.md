<!-- Generated file — do not edit; regenerated with the SDK. -->

# Policy — operations

Accessor: `client.policy` · Source: `src/resources/policy.ts` · 3 operations · Request and error types: namespace `Policy`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-efs`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteFileSystemPolicy

- **Signature**: `deleteFileSystemPolicy(request: Policy.DeleteFileSystemPolicyRequest, options?: RequestOptions): ApiPromise<string, Policy.DeleteFileSystemPolicyError>`
- **Wire**: `DELETE /2015-02-01/file-systems/{FileSystemId}/policy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonEfsError` with `kind: "api"`, an instance of `Policy.DeleteFileSystemPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequest"` [400] `BadRequest` · `"fileSystemNotFound"` [404] `FileSystemNotFound` · `"incorrectFileSystemLifeCycleState"` [409] `IncorrectFileSystemLifeCycleState` · `"internalServerError"` [500] `InternalServerError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Policy.DeleteFileSystemPolicyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `fileSystemId` | `path` | `FileSystemId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequest` | `badRequestSchema` | `src/models/bad-request.ts` |
| `FileSystemNotFound` | `fileSystemNotFoundSchema` | `src/models/file-system-not-found.ts` |
| `IncorrectFileSystemLifeCycleState` | `incorrectFileSystemLifeCycleStateSchema` | `src/models/incorrect-file-system-life-cycle-state.ts` |
| `InternalServerError` | `internalServerErrorSchema` | `src/models/internal-server-error.ts` |

### describeFileSystemPolicy

- **Signature**: `describeFileSystemPolicy(request: Policy.DescribeFileSystemPolicyRequest, options?: RequestOptions): ApiPromise<FileSystemPolicyDescription, Policy.DescribeFileSystemPolicyError>`
- **Wire**: `GET /2015-02-01/file-systems/{FileSystemId}/policy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `FileSystemPolicyDescription`
- **Error**: `AmazonEfsError` with `kind: "api"`, an instance of `Policy.DescribeFileSystemPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequest"` [400] `BadRequest` · `"fileSystemNotFound"` [404] `FileSystemNotFound` · `"internalServerError"` [500] `InternalServerError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Policy.DescribeFileSystemPolicyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `fileSystemId` | `path` | `FileSystemId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `FileSystemPolicyDescription` | `fileSystemPolicyDescriptionSchema` | `src/models/file-system-policy-description.ts` |
| `BadRequest` | `badRequestSchema` | `src/models/bad-request.ts` |
| `FileSystemNotFound` | `fileSystemNotFoundSchema` | `src/models/file-system-not-found.ts` |
| `InternalServerError` | `internalServerErrorSchema` | `src/models/internal-server-error.ts` |

### putFileSystemPolicy

- **Signature**: `putFileSystemPolicy(request: Policy.PutFileSystemPolicyRequest, options?: RequestOptions): ApiPromise<FileSystemPolicyDescription, Policy.PutFileSystemPolicyError>`
- **Wire**: `PUT /2015-02-01/file-systems/{FileSystemId}/policy`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `FileSystemPolicyDescription`
- **Error**: `AmazonEfsError` with `kind: "api"`, an instance of `Policy.PutFileSystemPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequest"` [400] `BadRequest` · `"fileSystemNotFound"` [404] `FileSystemNotFound` · `"incorrectFileSystemLifeCycleState"` [409] `IncorrectFileSystemLifeCycleState` · `"internalServerError"` [500] `InternalServerError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Policy.PutFileSystemPolicyRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `fileSystemId` | `path` | `FileSystemId` | `string` | yes |
| `body` | `body` | — | `FileSystemsPolicy201521Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FileSystemsPolicy201521Request` | `fileSystemsPolicy201521RequestSchema` | `src/models/file-systems-policy201521-request.ts` |
| `FileSystemPolicyDescription` | `fileSystemPolicyDescriptionSchema` | `src/models/file-system-policy-description.ts` |
| `BadRequest` | `badRequestSchema` | `src/models/bad-request.ts` |
| `FileSystemNotFound` | `fileSystemNotFoundSchema` | `src/models/file-system-not-found.ts` |
| `IncorrectFileSystemLifeCycleState` | `incorrectFileSystemLifeCycleStateSchema` | `src/models/incorrect-file-system-life-cycle-state.ts` |
| `InternalServerError` | `internalServerErrorSchema` | `src/models/internal-server-error.ts` |

