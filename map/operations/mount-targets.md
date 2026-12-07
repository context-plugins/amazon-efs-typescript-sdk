<!-- Generated file — do not edit; regenerated with the SDK. -->

# MountTargets — operations

Accessor: `client.mountTargets` · Source: `src/resources/mount-targets.ts` · 3 operations · Request and error types: namespace `MountTargets`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-efs`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createMountTarget

- **Signature**: `createMountTarget(request?: MountTargets.CreateMountTargetRequest, options?: RequestOptions): ApiPromise<MountTargetDescription, MountTargets.CreateMountTargetError>`
- **Wire**: `POST /2015-02-01/mount-targets`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `MountTargetDescription`
- **Error**: `AmazonEfsError` with `kind: "api"`, an instance of `MountTargets.CreateMountTargetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"availabilityZonesMismatch"` [400] `AvailabilityZonesMismatch` · `"fileSystemNotFound"` [404] `FileSystemNotFound` · `"incorrectFileSystemLifeCycleState"` [409] `IncorrectFileSystemLifeCycleState` · `"internalServerError"` [500] `InternalServerError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MountTargets.CreateMountTargetRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `MountTargets201521Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MountTargets201521Request` | `mountTargets201521RequestSchema` | `src/models/mount-targets201521-request.ts` |
| `MountTargetDescription` | `mountTargetDescriptionSchema` | `src/models/mount-target-description.ts` |
| `AvailabilityZonesMismatch` | `availabilityZonesMismatchSchema` | `src/models/availability-zones-mismatch.ts` |
| `FileSystemNotFound` | `fileSystemNotFoundSchema` | `src/models/file-system-not-found.ts` |
| `IncorrectFileSystemLifeCycleState` | `incorrectFileSystemLifeCycleStateSchema` | `src/models/incorrect-file-system-life-cycle-state.ts` |
| `InternalServerError` | `internalServerErrorSchema` | `src/models/internal-server-error.ts` |

### deleteMountTarget

- **Signature**: `deleteMountTarget(request: MountTargets.DeleteMountTargetRequest, options?: RequestOptions): ApiPromise<string, MountTargets.DeleteMountTargetError>`
- **Wire**: `DELETE /2015-02-01/mount-targets/{MountTargetId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonEfsError` with `kind: "api"`, an instance of `MountTargets.DeleteMountTargetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequest"` [400] `BadRequest` · `"dependencyTimeout"` [504] `DependencyTimeout` · `"internalServerError"` [500] `InternalServerError` · `"mountTargetNotFound"` [404] `MountTargetNotFound` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MountTargets.DeleteMountTargetRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `mountTargetId` | `path` | `MountTargetId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `BadRequest` | `badRequestSchema` | `src/models/bad-request.ts` |
| `DependencyTimeout` | `dependencyTimeoutSchema` | `src/models/dependency-timeout.ts` |
| `InternalServerError` | `internalServerErrorSchema` | `src/models/internal-server-error.ts` |
| `MountTargetNotFound` | `mountTargetNotFoundSchema` | `src/models/mount-target-not-found.ts` |

### describeMountTargets

- **Signature**: `describeMountTargets(request?: MountTargets.DescribeMountTargetsRequest, options?: RequestOptions): ApiPromise<DescribeMountTargetsResponse, MountTargets.DescribeMountTargetsError>`
- **Wire**: `GET /2015-02-01/mount-targets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeMountTargetsResponse`
- **Error**: `AmazonEfsError` with `kind: "api"`, an instance of `MountTargets.DescribeMountTargetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessPointNotFound"` [404] `AccessPointNotFound` · `"badRequest"` [400] `BadRequest` · `"internalServerError"` [500] `InternalServerError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MountTargets.DescribeMountTargetsRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `maxItems` | `query` | `MaxItems` | `number` | no |
| `marker` | `query` | `Marker` | `string` | no |
| `fileSystemId` | `query` | `FileSystemId` | `string` | no |
| `mountTargetId` | `query` | `MountTargetId` | `string` | no |
| `accessPointId` | `query` | `AccessPointId` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeMountTargetsResponse` | `describeMountTargetsResponseSchema` | `src/models/describe-mount-targets-response.ts` |
| `AccessPointNotFound` | `accessPointNotFoundSchema` | `src/models/access-point-not-found.ts` |
| `BadRequest` | `badRequestSchema` | `src/models/bad-request.ts` |
| `InternalServerError` | `internalServerErrorSchema` | `src/models/internal-server-error.ts` |

