<!-- Generated file — do not edit; regenerated with the SDK. -->

# AccessPoints — operations

Accessor: `client.accessPoints` · Source: `src/resources/access-points.ts` · 3 operations · Request and error types: namespace `AccessPoints`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-efs`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAccessPoint

- **Signature**: `createAccessPoint(request?: AccessPoints.CreateAccessPointRequest, options?: RequestOptions): ApiPromise<AccessPointDescription, AccessPoints.CreateAccessPointError>`
- **Wire**: `POST /2015-02-01/access-points`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AccessPointDescription`
- **Error**: `AmazonEfsError` with `kind: "api"`, an instance of `AccessPoints.CreateAccessPointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessPointAlreadyExists"` [409] `AccessPointAlreadyExists` · `"accessPointLimitExceeded"` [403] `AccessPointLimitExceeded` · `"badRequest"` [400] `BadRequest` · `"fileSystemNotFound"` [404] `FileSystemNotFound` · `"internalServerError"` [500] `InternalServerError` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessPoints.CreateAccessPointRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AccessPoints201521Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessPoints201521Request` | `accessPoints201521RequestSchema` | `src/models/access-points201521-request.ts` |
| `AccessPointDescription` | `accessPointDescriptionSchema` | `src/models/access-point-description.ts` |
| `AccessPointAlreadyExists` | `accessPointAlreadyExistsSchema` | `src/models/access-point-already-exists.ts` |
| `AccessPointLimitExceeded` | `accessPointLimitExceededSchema` | `src/models/access-point-limit-exceeded.ts` |
| `BadRequest` | `badRequestSchema` | `src/models/bad-request.ts` |
| `FileSystemNotFound` | `fileSystemNotFoundSchema` | `src/models/file-system-not-found.ts` |
| `InternalServerError` | `internalServerErrorSchema` | `src/models/internal-server-error.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteAccessPoint

- **Signature**: `deleteAccessPoint(request: AccessPoints.DeleteAccessPointRequest, options?: RequestOptions): ApiPromise<string, AccessPoints.DeleteAccessPointError>`
- **Wire**: `DELETE /2015-02-01/access-points/{AccessPointId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonEfsError` with `kind: "api"`, an instance of `AccessPoints.DeleteAccessPointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessPointNotFound"` [404] `AccessPointNotFound` · `"badRequest"` [400] `BadRequest` · `"internalServerError"` [500] `InternalServerError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessPoints.DeleteAccessPointRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accessPointId` | `path` | `AccessPointId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessPointNotFound` | `accessPointNotFoundSchema` | `src/models/access-point-not-found.ts` |
| `BadRequest` | `badRequestSchema` | `src/models/bad-request.ts` |
| `InternalServerError` | `internalServerErrorSchema` | `src/models/internal-server-error.ts` |

### describeAccessPoints

- **Signature**: `describeAccessPoints(request?: AccessPoints.DescribeAccessPointsRequest, options?: RequestOptions): ApiPromise<DescribeAccessPointsResponse, AccessPoints.DescribeAccessPointsError>`
- **Wire**: `GET /2015-02-01/access-points`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DescribeAccessPointsResponse`
- **Error**: `AmazonEfsError` with `kind: "api"`, an instance of `AccessPoints.DescribeAccessPointsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessPointNotFound"` [404] `AccessPointNotFound` · `"badRequest"` [400] `BadRequest` · `"internalServerError"` [500] `InternalServerError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AccessPoints.DescribeAccessPointsRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `maxResults` | `query` | `MaxResults` | `number` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |
| `accessPointId` | `query` | `AccessPointId` | `string` | no |
| `fileSystemId` | `query` | `FileSystemId` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeAccessPointsResponse` | `describeAccessPointsResponseSchema` | `src/models/describe-access-points-response.ts` |
| `AccessPointNotFound` | `accessPointNotFoundSchema` | `src/models/access-point-not-found.ts` |
| `BadRequest` | `badRequestSchema` | `src/models/bad-request.ts` |
| `InternalServerError` | `internalServerErrorSchema` | `src/models/internal-server-error.ts` |

