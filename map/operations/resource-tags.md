<!-- Generated file — do not edit; regenerated with the SDK. -->

# ResourceTags — operations

Accessor: `client.resourceTags` · Source: `src/resources/resource-tags.ts` · 3 operations · Request and error types: namespace `ResourceTags`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-efs`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listTagsForResource

- **Signature**: `listTagsForResource(request: ResourceTags.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise<ListTagsForResourceResponse, ResourceTags.ListTagsForResourceError>`
- **Wire**: `GET /2015-02-01/resource-tags/{ResourceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListTagsForResourceResponse`
- **Error**: `AmazonEfsError` with `kind: "api"`, an instance of `ResourceTags.ListTagsForResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessPointNotFound"` [404] `AccessPointNotFound` · `"badRequest"` [400] `BadRequest` · `"internalServerError"` [500] `InternalServerError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ResourceTags.ListTagsForResourceRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceId` | `path` | `ResourceId` | `string` | yes |
| `maxResults` | `query` | `MaxResults` | `number` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListTagsForResourceResponse` | `listTagsForResourceResponseSchema` | `src/models/list-tags-for-resource-response.ts` |
| `AccessPointNotFound` | `accessPointNotFoundSchema` | `src/models/access-point-not-found.ts` |
| `BadRequest` | `badRequestSchema` | `src/models/bad-request.ts` |
| `InternalServerError` | `internalServerErrorSchema` | `src/models/internal-server-error.ts` |

### tagResource

- **Signature**: `tagResource(request: ResourceTags.TagResourceRequest, options?: RequestOptions): ApiPromise<string, ResourceTags.TagResourceError>`
- **Wire**: `POST /2015-02-01/resource-tags/{ResourceId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonEfsError` with `kind: "api"`, an instance of `ResourceTags.TagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessPointNotFound"` [404] `AccessPointNotFound` · `"badRequest"` [400] `BadRequest` · `"internalServerError"` [500] `InternalServerError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ResourceTags.TagResourceRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceId` | `path` | `ResourceId` | `string` | yes |
| `body` | `body` | — | `ResourceTags201521Request` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ResourceTags201521Request` | `resourceTags201521RequestSchema` | `src/models/resource-tags201521-request.ts` |
| `AccessPointNotFound` | `accessPointNotFoundSchema` | `src/models/access-point-not-found.ts` |
| `BadRequest` | `badRequestSchema` | `src/models/bad-request.ts` |
| `InternalServerError` | `internalServerErrorSchema` | `src/models/internal-server-error.ts` |

### untagResource

- **Signature**: `untagResource(request: ResourceTags.UntagResourceRequest, options?: RequestOptions): ApiPromise<string, ResourceTags.UntagResourceError>`
- **Wire**: `DELETE /2015-02-01/resource-tags/{ResourceId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonEfsError` with `kind: "api"`, an instance of `ResourceTags.UntagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessPointNotFound"` [404] `AccessPointNotFound` · `"badRequest"` [400] `BadRequest` · `"internalServerError"` [500] `InternalServerError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ResourceTags.UntagResourceRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `resourceId` | `path` | `ResourceId` | `string` | yes |
| `tagKeys` | `query` | — | `string[]` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessPointNotFound` | `accessPointNotFoundSchema` | `src/models/access-point-not-found.ts` |
| `BadRequest` | `badRequestSchema` | `src/models/bad-request.ts` |
| `InternalServerError` | `internalServerErrorSchema` | `src/models/internal-server-error.ts` |

