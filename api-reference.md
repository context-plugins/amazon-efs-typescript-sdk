# Reference

> Source: [AmazonEfsClient](src/client.ts)

## AccessPoints

> Source: [AccessPoints](src/resources/access-points.ts)

<details>
<summary><code>createAccessPoint(request?: AccessPoints.CreateAccessPointRequest, options?: RequestOptions): ApiPromise&lt;AccessPointDescription, AccessPoints.CreateAccessPointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an EFS access point. An access point is an application-specific view into an EFS file system that applies an operating system user and group, and a file system path, to any file system request made through the access point. The operating system user and group override any identity information provided by the NFS client. The file system path is exposed as the access point's root directory. Applications using the access point can only access data in the application's own directory and any subdirectories. A file system can have a maximum of 10,000 access points unless you request an increase. To learn more, see Mounting a file system using EFS access points. If multiple requests to create access points on the same file system are sent in quick succession, and the file system is near the limit of access points, you may experience a throttling response for these requests. This is to ensure that the file system does not exceed the stated access point limit. This operation requires permissions for the elasticfilesystem:CreateAccessPoint action. Access points can be tagged on creation. If tags are specified in the creation action, IAM performs additional authorization on the elasti

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accessPoints.createAccessPoint();
  // TODO: Handle 'response' of type AccessPointDescription
} catch (err) {
  // TODO: Handle 'err' of type AccessPoints.CreateAccessPointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessPoints.createAccessPoint().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AccessPointDescription
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AccessPoints201521Request](src/models/access-points201521-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessPoints.createAccessPoint(request)`

- **OnSuccess**: <code>[AccessPointDescription](src/models/access-point-description.ts)</code>
- **OnError**: throws <code>[AccessPoints.CreateAccessPointError](src/resources/access-points.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessPoints.createAccessPoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AccessPointDescription, AccessPoints.CreateAccessPointError&gt;</code>, with `result.value` of type <code>[AccessPointDescription](src/models/access-point-description.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEfsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAccessPoint(request: AccessPoints.DeleteAccessPointRequest, options?: RequestOptions): ApiPromise&lt;string, AccessPoints.DeleteAccessPointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified access point. After deletion is complete, new clients can no longer connect to the access points. Clients connected to the access point at the time of deletion will continue to function until they terminate their connection. This operation requires permissions for the elasticfilesystem:DeleteAccessPoint action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accessPoints.deleteAccessPoint({ accessPointId: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type AccessPoints.DeleteAccessPointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessPoints
  .deleteAccessPoint({ accessPointId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accessPointId</code> | <code>string</code> | The ID of the access point that you want to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessPoints.deleteAccessPoint(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[AccessPoints.DeleteAccessPointError](src/resources/access-points.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessPoints.deleteAccessPoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, AccessPoints.DeleteAccessPointError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEfsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAccessPoints(request?: AccessPoints.DescribeAccessPointsRequest, options?: RequestOptions): ApiPromise&lt;DescribeAccessPointsResponse, AccessPoints.DescribeAccessPointsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the description of a specific Amazon EFS access point if the AccessPointId is provided. If you provide an EFS FileSystemId, it returns descriptions of all access points for that file system. You can provide either an AccessPointId or a FileSystemId in the request, but not both. This operation requires permissions for the elasticfilesystem:DescribeAccessPoints action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accessPoints.describeAccessPoints();
  // TODO: Handle 'response' of type DescribeAccessPointsResponse
} catch (err) {
  // TODO: Handle 'err' of type AccessPoints.DescribeAccessPointsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessPoints.describeAccessPoints().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeAccessPointsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | (Optional) When retrieving all access points for a file system, you can optionally specify the MaxItems parameter to limit the number of objects returned in a response. The default value is 100. |
| <code>nextToken?</code> | <code>string</code> | NextToken is present if the response is paginated. You can use NextMarker in the subsequent request to fetch the next page of access point descriptions. |
| <code>accessPointId?</code> | <code>string</code> | (Optional) Specifies an EFS access point to describe in the response; mutually exclusive with FileSystemId. |
| <code>fileSystemId?</code> | <code>string</code> | (Optional) If you provide a FileSystemId, EFS returns all access points for that file system; mutually exclusive with AccessPointId. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessPoints.describeAccessPoints(request)`

- **OnSuccess**: <code>[DescribeAccessPointsResponse](src/models/describe-access-points-response.ts)</code>
- **OnError**: throws <code>[AccessPoints.DescribeAccessPointsError](src/resources/access-points.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessPoints.describeAccessPoints(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeAccessPointsResponse, AccessPoints.DescribeAccessPointsError&gt;</code>, with `result.value` of type <code>[DescribeAccessPointsResponse](src/models/describe-access-points-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEfsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Filesystems

> Source: [Filesystems](src/resources/filesystems.ts)

<details>
<summary><code>createFileSystem(request?: Filesystems.CreateFileSystemRequest, options?: RequestOptions): ApiPromise&lt;FileSystemDescription, Filesystems.CreateFileSystemError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new, empty file system. The operation requires a creation token in the request that Amazon EFS uses to ensure idempotent creation (calling the operation with same creation token has no effect). If a file system does not currently exist that is owned by the caller's Amazon Web Services account with the specified creation token, this operation does the following: Creates a new, empty file system. The file system will have an Amazon EFS assigned ID, and an initial lifecycle state creating. Returns with the description of the created file system. Otherwise, this operation returns a FileSystemAlreadyExists error with the ID of the existing file system. For basic use cases, you can use a randomly generated UUID for the creation token. The idempotent operation allows you to retry a CreateFileSystem call without risk of creating an extra file system. This can happen when an initial call fails in a way that leaves it uncertain whether or not a file system was actually created. An example might be that a transport level timeout occurred or your connection was reset. As long as you use the same creation token, if the initial call had succeeded in creating a file system, the client c

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.filesystems.createFileSystem();
  // TODO: Handle 'response' of type FileSystemDescription
} catch (err) {
  // TODO: Handle 'err' of type Filesystems.CreateFileSystemError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.filesystems.createFileSystem().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FileSystemDescription
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[FileSystems201521Request](src/models/file-systems201521-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.filesystems.createFileSystem(request)`

- **OnSuccess**: <code>[FileSystemDescription](src/models/file-system-description.ts)</code>
- **OnError**: throws <code>[Filesystems.CreateFileSystemError](src/resources/filesystems.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.filesystems.createFileSystem(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FileSystemDescription, Filesystems.CreateFileSystemError&gt;</code>, with `result.value` of type <code>[FileSystemDescription](src/models/file-system-description.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEfsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteFileSystem(request: Filesystems.DeleteFileSystemRequest, options?: RequestOptions): ApiPromise&lt;string, Filesystems.DeleteFileSystemError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a file system, permanently severing access to its contents. Upon return, the file system no longer exists and you can't access any contents of the deleted file system. You need to manually delete mount targets attached to a file system before you can delete an EFS file system. This step is performed for you when you use the Amazon Web Services console to delete a file system. You cannot delete a file system that is part of an EFS replication configuration. You need to delete the replication configuration first. You can't delete a file system that is in use. That is, if the file system has any mount targets, you must first delete them. For more information, see DescribeMountTargets and DeleteMountTarget. The DeleteFileSystem call returns while the file system state is still deleting. You can check the file system deletion status by calling the DescribeFileSystems operation, which returns a list of file systems in your account. If you pass file system ID or creation token for the deleted file system, the DescribeFileSystems returns a 404 FileSystemNotFound error. This operation requires permissions for the elasticfilesystem:DeleteFileSystem action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.filesystems.deleteFileSystem({ fileSystemId: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Filesystems.DeleteFileSystemError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.filesystems
  .deleteFileSystem({ fileSystemId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>fileSystemId</code> | <code>string</code> | The ID of the file system you want to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.filesystems.deleteFileSystem(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Filesystems.DeleteFileSystemError](src/resources/filesystems.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.filesystems.deleteFileSystem(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Filesystems.DeleteFileSystemError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEfsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeFileSystems(request?: Filesystems.DescribeFileSystemsRequest, options?: RequestOptions): ApiPromise&lt;DescribeFileSystemsResponse, Filesystems.DescribeFileSystemsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the description of a specific Amazon EFS file system if either the file system CreationToken or the FileSystemId is provided. Otherwise, it returns descriptions of all file systems owned by the caller's Amazon Web Services account in the Amazon Web Services Region of the endpoint that you're calling. When retrieving all file system descriptions, you can optionally specify the MaxItems parameter to limit the number of descriptions in a response. This number is automatically set to 100. If more file system descriptions remain, Amazon EFS returns a NextMarker, an opaque token, in the response. In this case, you should send a subsequent request with the Marker request parameter set to the value of NextMarker. To retrieve a list of your file system descriptions, this operation is used in an iterative process, where DescribeFileSystems is called first without the Marker and then the operation continues to call it with the Marker parameter set to the value of the NextMarker from the previous response until the response has no NextMarker. The order of file systems returned in the response of one DescribeFileSystems call and the order of file systems returned across the responses of

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.filesystems.describeFileSystems();
  // TODO: Handle 'response' of type DescribeFileSystemsResponse
} catch (err) {
  // TODO: Handle 'err' of type Filesystems.DescribeFileSystemsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.filesystems.describeFileSystems().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeFileSystemsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxItems?</code> | <code>number</code> | (Optional) Specifies the maximum number of file systems to return in the response (integer). This number is automatically set to 100. The response is paginated at 100 per page if you have more than 100 file systems. |
| <code>marker?</code> | <code>string</code> | (Optional) Opaque pagination token returned from a previous DescribeFileSystems operation (String). If present, specifies to continue the list from where the returning call had left off. |
| <code>creationToken?</code> | <code>string</code> | (Optional) Restricts the list to the file system with this creation token (String). You specify a creation token when you create an Amazon EFS file system. |
| <code>fileSystemId?</code> | <code>string</code> | (Optional) ID of the file system whose description you want to retrieve (String). |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.filesystems.describeFileSystems(request)`

- **OnSuccess**: <code>[DescribeFileSystemsResponse](src/models/describe-file-systems-response.ts)</code>
- **OnError**: throws <code>[Filesystems.DescribeFileSystemsError](src/resources/filesystems.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.filesystems.describeFileSystems(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeFileSystemsResponse, Filesystems.DescribeFileSystemsError&gt;</code>, with `result.value` of type <code>[DescribeFileSystemsResponse](src/models/describe-file-systems-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEfsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeReplicationConfigurations(request?: Filesystems.DescribeReplicationConfigurationsRequest, options?: RequestOptions): ApiPromise&lt;DescribeReplicationConfigurationsResponse, Filesystems.DescribeReplicationConfigurationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the replication configuration for a specific file system. If a file system is not specified, all of the replication configurations for the Amazon Web Services account in an Amazon Web Services Region are retrieved.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.filesystems.describeReplicationConfigurations();
  // TODO: Handle 'response' of type DescribeReplicationConfigurationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Filesystems.DescribeReplicationConfigurationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.filesystems.describeReplicationConfigurations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeReplicationConfigurationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>fileSystemId?</code> | <code>string</code> | You can retrieve the replication configuration for a specific file system by providing its file system ID. For cross-account,cross-region replication, an account can only describe the replication configuration for a file system in its own Region. |
| <code>nextToken?</code> | <code>string</code> | NextToken is present if the response is paginated. You can use NextToken in a subsequent request to fetch the next page of output. |
| <code>maxResults?</code> | <code>number</code> | (Optional) To limit the number of objects returned in a response, you can specify the MaxItems parameter. The default value is 100. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.filesystems.describeReplicationConfigurations(request)`

- **OnSuccess**: <code>[DescribeReplicationConfigurationsResponse](src/models/describe-replication-configurations-response.ts)</code>
- **OnError**: throws <code>[Filesystems.DescribeReplicationConfigurationsError](src/resources/filesystems.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.filesystems.describeReplicationConfigurations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeReplicationConfigurationsResponse, Filesystems.DescribeReplicationConfigurationsError&gt;</code>, with `result.value` of type <code>[DescribeReplicationConfigurationsResponse](src/models/describe-replication-configurations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEfsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateFileSystem(request: Filesystems.UpdateFileSystemRequest, options?: RequestOptions): ApiPromise&lt;FileSystemDescription, Filesystems.UpdateFileSystemError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the throughput mode or the amount of provisioned throughput of an existing file system.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.filesystems.updateFileSystem({ fileSystemId: "some example string" });
  // TODO: Handle 'response' of type FileSystemDescription
} catch (err) {
  // TODO: Handle 'err' of type Filesystems.UpdateFileSystemError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.filesystems
  .updateFileSystem({ fileSystemId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FileSystemDescription
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>fileSystemId</code> | <code>string</code> | The ID of the file system that you want to update. |
| <code>body?</code> | <code>[FileSystems201521RequestUpdateFileSystem](src/models/file-systems201521-request-update-file-system.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.filesystems.updateFileSystem(request)`

- **OnSuccess**: <code>[FileSystemDescription](src/models/file-system-description.ts)</code>
- **OnError**: throws <code>[Filesystems.UpdateFileSystemError](src/resources/filesystems.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.filesystems.updateFileSystem(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FileSystemDescription, Filesystems.UpdateFileSystemError&gt;</code>, with `result.value` of type <code>[FileSystemDescription](src/models/file-system-description.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEfsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## MountTargets

> Source: [MountTargets](src/resources/mount-targets.ts)

<details>
<summary><code>createMountTarget(request?: MountTargets.CreateMountTargetRequest, options?: RequestOptions): ApiPromise&lt;MountTargetDescription, MountTargets.CreateMountTargetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a mount target for a file system. You can then mount the file system on EC2 instances by using the mount target. You can create one mount target in each Availability Zone in your VPC. All EC2 instances in a VPC within a given Availability Zone share a single mount target for a given file system. If you have multiple subnets in an Availability Zone, you create a mount target in one of the subnets. EC2 instances do not need to be in the same subnet as the mount target in order to access their file system. You can create only one mount target for a One Zone file system. You must create that mount target in the same Availability Zone in which the file system is located. Use the AvailabilityZoneName and AvailabiltyZoneId properties in the DescribeFileSystems response object to get this information. Use the subnetId associated with the file system's Availability Zone when creating the mount target. For more information, see Amazon EFS: How it Works. To create a mount target for a file system, the file system's lifecycle state must be available. For more information, see DescribeFileSystems. In the request, provide the following: The file system ID for which you are creating the m

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.mountTargets.createMountTarget({
    body: { fileSystemId: "fs-01234567", subnetId: "subnet-1234abcd" },
  });
  // TODO: Handle 'response' of type MountTargetDescription
} catch (err) {
  // TODO: Handle 'err' of type MountTargets.CreateMountTargetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mountTargets
  .createMountTarget({ body: { fileSystemId: "fs-01234567", subnetId: "subnet-1234abcd" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type MountTargetDescription
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[MountTargets201521Request](src/models/mount-targets201521-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mountTargets.createMountTarget(request)`

- **OnSuccess**: <code>[MountTargetDescription](src/models/mount-target-description.ts)</code>
- **OnError**: throws <code>[MountTargets.CreateMountTargetError](src/resources/mount-targets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mountTargets.createMountTarget(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;MountTargetDescription, MountTargets.CreateMountTargetError&gt;</code>, with `result.value` of type <code>[MountTargetDescription](src/models/mount-target-description.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEfsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteMountTarget(request: MountTargets.DeleteMountTargetRequest, options?: RequestOptions): ApiPromise&lt;string, MountTargets.DeleteMountTargetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified mount target. This operation forcibly breaks any mounts of the file system by using the mount target that is being deleted, which might disrupt instances or applications using those mounts. To avoid applications getting cut off abruptly, you might consider unmounting any mounts of the mount target, if feasible. The operation also deletes the associated network interface. Uncommitted writes might be lost, but breaking a mount target using this operation does not corrupt the file system itself. The file system you created remains. You can mount an EC2 instance in your VPC by using another mount target. This operation requires permissions for the following action on the file system: elasticfilesystem:DeleteMountTarget The DeleteMountTarget call returns while the mount target state is still deleting. You can check the mount target deletion by calling the DescribeMountTargets operation, which returns a list of mount target descriptions for the given file system. The operation also requires permissions for the following Amazon EC2 action on the mount target's network interface: ec2:DeleteNetworkInterface

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.mountTargets.deleteMountTarget({ mountTargetId: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type MountTargets.DeleteMountTargetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mountTargets
  .deleteMountTarget({ mountTargetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>mountTargetId</code> | <code>string</code> | The ID of the mount target to delete (String). |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mountTargets.deleteMountTarget(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[MountTargets.DeleteMountTargetError](src/resources/mount-targets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mountTargets.deleteMountTarget(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, MountTargets.DeleteMountTargetError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEfsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeMountTargets(request?: MountTargets.DescribeMountTargetsRequest, options?: RequestOptions): ApiPromise&lt;DescribeMountTargetsResponse, MountTargets.DescribeMountTargetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the descriptions of all the current mount targets, or a specific mount target, for a file system. When requesting all of the current mount targets, the order of mount targets returned in the response is unspecified. This operation requires permissions for the elasticfilesystem:DescribeMountTargets action, on either the file system ID that you specify in FileSystemId, or on the file system of the mount target that you specify in MountTargetId.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.mountTargets.describeMountTargets();
  // TODO: Handle 'response' of type DescribeMountTargetsResponse
} catch (err) {
  // TODO: Handle 'err' of type MountTargets.DescribeMountTargetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.mountTargets.describeMountTargets().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeMountTargetsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxItems?</code> | <code>number</code> | (Optional) Maximum number of mount targets to return in the response. Currently, this number is automatically set to 10, and other values are ignored. The response is paginated at 100 per page if you have more than 100 mount targets. |
| <code>marker?</code> | <code>string</code> | (Optional) Opaque pagination token returned from a previous DescribeMountTargets operation (String). If present, it specifies to continue the list from where the previous returning call left off. |
| <code>fileSystemId?</code> | <code>string</code> | (Optional) ID of the file system whose mount targets you want to list (String). It must be included in your request if an AccessPointId or MountTargetId is not included. Accepts either a file system ID or ARN as input. |
| <code>mountTargetId?</code> | <code>string</code> | (Optional) ID of the mount target that you want to have described (String). It must be included in your request if FileSystemId is not included. Accepts either a mount target ID or ARN as input. |
| <code>accessPointId?</code> | <code>string</code> | (Optional) The ID of the access point whose mount targets that you want to list. It must be included in your request if a FileSystemId or MountTargetId is not included in your request. Accepts either an access point ID or ARN as input. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.mountTargets.describeMountTargets(request)`

- **OnSuccess**: <code>[DescribeMountTargetsResponse](src/models/describe-mount-targets-response.ts)</code>
- **OnError**: throws <code>[MountTargets.DescribeMountTargetsError](src/resources/mount-targets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.mountTargets.describeMountTargets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeMountTargetsResponse, MountTargets.DescribeMountTargetsError&gt;</code>, with `result.value` of type <code>[DescribeMountTargetsResponse](src/models/describe-mount-targets-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEfsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>createReplicationConfiguration(request: Operations.CreateReplicationConfigurationRequest, options?: RequestOptions): ApiPromise&lt;ReplicationConfigurationDescription, Operations.CreateReplicationConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a replication conﬁguration to either a new or existing EFS file system. For more information, see Amazon EFS replication in the Amazon EFS User Guide. The replication configuration specifies the following: Source file system – The EFS file system that you want to replicate. Destination file system – The destination file system to which the source file system is replicated. There can only be one destination file system in a replication configuration. A file system can be part of only one replication configuration. The destination parameters for the replication configuration depend on whether you are replicating to a new file system or to an existing file system, and if you are replicating across Amazon Web Services accounts. See DestinationToCreate for more information. This operation requires permissions for the elasticfilesystem:CreateReplicationConfiguration action. Additionally, other permissions are required depending on how you are replicating file systems. For more information, see Required permissions for replication in the Amazon EFS User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createReplicationConfiguration({
    sourceFileSystemId: "some example string",
  });
  // TODO: Handle 'response' of type ReplicationConfigurationDescription
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateReplicationConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .createReplicationConfiguration({ sourceFileSystemId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ReplicationConfigurationDescription
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sourceFileSystemId</code> | <code>string</code> | Specifies the Amazon EFS file system that you want to replicate. This file system cannot already be a source or destination file system in another replication configuration. |
| <code>body?</code> | <code>[FileSystemsReplicationConfiguration201521Request](src/models/file-systems-replication-configuration201521-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createReplicationConfiguration(request)`

- **OnSuccess**: <code>[ReplicationConfigurationDescription](src/models/replication-configuration-description.ts)</code>
- **OnError**: throws <code>[Operations.CreateReplicationConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createReplicationConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ReplicationConfigurationDescription, Operations.CreateReplicationConfigurationError&gt;</code>, with `result.value` of type <code>[ReplicationConfigurationDescription](src/models/replication-configuration-description.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEfsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createTags(request: Operations.CreateTagsRequest, options?: RequestOptions): ApiPromise&lt;string, Operations.CreateTagsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

DEPRECATED - CreateTags is deprecated and not maintained. To create tags for EFS resources, use the API action. Creates or overwrites tags associated with a file system. Each tag is a key-value pair. If a tag key specified in the request already exists on the file system, this operation overwrites its value with the value provided in the request. If you add the Name tag to your file system, Amazon EFS returns it in the response to the DescribeFileSystems operation. This operation requires permission for the elasticfilesystem:CreateTags action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createTags({
    fileSystemId: "some example string",
    body: { tags: [{ key: "Name", value: "MyFileSystem" }] },
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateTagsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .createTags({
    fileSystemId: "some example string",
    body: { tags: [{ key: "Name", value: "MyFileSystem" }] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>fileSystemId</code> | <code>string</code> | The ID of the file system whose tags you want to modify (String). This operation modifies the tags only, not the file system. |
| <code>body?</code> | <code>[CreateTags201521Request](src/models/create-tags201521-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createTags(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Operations.CreateTagsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createTags(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Operations.CreateTagsError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEfsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteReplicationConfiguration(request: Operations.DeleteReplicationConfigurationRequest, options?: RequestOptions): ApiPromise&lt;string, Operations.DeleteReplicationConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a replication configuration. Deleting a replication configuration ends the replication process. After a replication configuration is deleted, the destination file system becomes Writeable and its replication overwrite protection is re-enabled. For more information, see Delete a replication configuration. This operation requires permissions for the elasticfilesystem:DeleteReplicationConfiguration action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deleteReplicationConfiguration({
    sourceFileSystemId: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteReplicationConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .deleteReplicationConfiguration({ sourceFileSystemId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sourceFileSystemId</code> | <code>string</code> | The ID of the source file system in the replication configuration. |
| <code>deletionMode?</code> | <code>[DeletionMode](src/models/deletion-mode.ts)</code> | When replicating across Amazon Web Services accounts or across Amazon Web Services Regions, Amazon EFS deletes the replication configuration from both the source and destination account or Region (ALL_CONFIGURATIONS) by default. If there's a configuration or permissions issue that prevents Amazon EFS from deleting the replication configuration from both sides, you can use the LOCAL_CONFIGURATION_ONLY mode to delete the replication configuration from only the local side (the account or Region from which the delete is performed). Only use the LOCAL_CONFIGURATION_ONLY mode in the case that Amazon |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteReplicationConfiguration(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Operations.DeleteReplicationConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteReplicationConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Operations.DeleteReplicationConfigurationError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEfsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteTags(request: Operations.DeleteTagsRequest, options?: RequestOptions): ApiPromise&lt;string, Operations.DeleteTagsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

DEPRECATED - DeleteTags is deprecated and not maintained. To remove tags from EFS resources, use the API action. Deletes the specified tags from a file system. If the DeleteTags request includes a tag key that doesn't exist, Amazon EFS ignores it and doesn't cause an error. For more information about tags and related restrictions, see Tag restrictions in the Billing and Cost Management User Guide. This operation requires permissions for the elasticfilesystem:DeleteTags action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.deleteTags({
    fileSystemId: "some example string",
    body: { tagKeys: ["Name"] },
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeleteTagsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .deleteTags({ fileSystemId: "some example string", body: { tagKeys: ["Name"] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>fileSystemId</code> | <code>string</code> | The ID of the file system whose tags you want to delete (String). |
| <code>body?</code> | <code>[DeleteTags201521Request](src/models/delete-tags201521-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deleteTags(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Operations.DeleteTagsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deleteTags(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Operations.DeleteTagsError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEfsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAccountPreferences(options?: RequestOptions): ApiPromise&lt;DescribeAccountPreferencesResponse, Operations.DescribeAccountPreferencesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the account preferences settings for the Amazon Web Services account associated with the user making the request, in the current Amazon Web Services Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.describeAccountPreferences();
  // TODO: Handle 'response' of type DescribeAccountPreferencesResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeAccountPreferencesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.describeAccountPreferences().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeAccountPreferencesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeAccountPreferences()`

- **OnSuccess**: <code>[DescribeAccountPreferencesResponse](src/models/describe-account-preferences-response.ts)</code>
- **OnError**: throws <code>[Operations.DescribeAccountPreferencesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeAccountPreferences().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeAccountPreferencesResponse, Operations.DescribeAccountPreferencesError&gt;</code>, with `result.value` of type <code>[DescribeAccountPreferencesResponse](src/models/describe-account-preferences-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEfsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeBackupPolicy(request: Operations.DescribeBackupPolicyRequest, options?: RequestOptions): ApiPromise&lt;BackupPolicyDescription, Operations.DescribeBackupPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the backup policy for the specified EFS file system.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.describeBackupPolicy({ fileSystemId: "some example string" });
  // TODO: Handle 'response' of type BackupPolicyDescription
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeBackupPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeBackupPolicy({ fileSystemId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BackupPolicyDescription
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>fileSystemId</code> | <code>string</code> | Specifies which EFS file system for which to retrieve the BackupPolicy. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeBackupPolicy(request)`

- **OnSuccess**: <code>[BackupPolicyDescription](src/models/backup-policy-description.ts)</code>
- **OnError**: throws <code>[Operations.DescribeBackupPolicyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeBackupPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BackupPolicyDescription, Operations.DescribeBackupPolicyError&gt;</code>, with `result.value` of type <code>[BackupPolicyDescription](src/models/backup-policy-description.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEfsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeLifecycleConfiguration(request: Operations.DescribeLifecycleConfigurationRequest, options?: RequestOptions): ApiPromise&lt;LifecycleConfigurationDescription, Operations.DescribeLifecycleConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the current LifecycleConfiguration object for the specified EFS file system. Lifecycle management uses the LifecycleConfiguration object to identify when to move files between storage classes. For a file system without a LifecycleConfiguration object, the call returns an empty array in the response. This operation requires permissions for the elasticfilesystem:DescribeLifecycleConfiguration operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.describeLifecycleConfiguration({
    fileSystemId: "some example string",
  });
  // TODO: Handle 'response' of type LifecycleConfigurationDescription
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeLifecycleConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeLifecycleConfiguration({ fileSystemId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type LifecycleConfigurationDescription
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>fileSystemId</code> | <code>string</code> | The ID of the file system whose LifecycleConfiguration object you want to retrieve (String). |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeLifecycleConfiguration(request)`

- **OnSuccess**: <code>[LifecycleConfigurationDescription](src/models/lifecycle-configuration-description.ts)</code>
- **OnError**: throws <code>[Operations.DescribeLifecycleConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeLifecycleConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;LifecycleConfigurationDescription, Operations.DescribeLifecycleConfigurationError&gt;</code>, with `result.value` of type <code>[LifecycleConfigurationDescription](src/models/lifecycle-configuration-description.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEfsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeMountTargetSecurityGroups(request: Operations.DescribeMountTargetSecurityGroupsRequest, options?: RequestOptions): ApiPromise&lt;DescribeMountTargetSecurityGroupsResponse, Operations.DescribeMountTargetSecurityGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the security groups currently in effect for a mount target. This operation requires that the network interface of the mount target has been created and the lifecycle state of the mount target is not deleted. This operation requires permissions for the following actions: elasticfilesystem:DescribeMountTargetSecurityGroups action on the mount target's file system. ec2:DescribeNetworkInterfaceAttribute action on the mount target's network interface.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.describeMountTargetSecurityGroups({
    mountTargetId: "some example string",
  });
  // TODO: Handle 'response' of type DescribeMountTargetSecurityGroupsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeMountTargetSecurityGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeMountTargetSecurityGroups({ mountTargetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeMountTargetSecurityGroupsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>mountTargetId</code> | <code>string</code> | The ID of the mount target whose security groups you want to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeMountTargetSecurityGroups(request)`

- **OnSuccess**: <code>[DescribeMountTargetSecurityGroupsResponse](src/models/describe-mount-target-security-groups-response.ts)</code>
- **OnError**: throws <code>[Operations.DescribeMountTargetSecurityGroupsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeMountTargetSecurityGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeMountTargetSecurityGroupsResponse, Operations.DescribeMountTargetSecurityGroupsError&gt;</code>, with `result.value` of type <code>[DescribeMountTargetSecurityGroupsResponse](src/models/describe-mount-target-security-groups-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEfsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeTags(request: Operations.DescribeTagsRequest, options?: RequestOptions): ApiPromise&lt;DescribeTagsResponse, Operations.DescribeTagsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

DEPRECATED - The DescribeTags action is deprecated and not maintained. To view tags associated with EFS resources, use the ListTagsForResource API action. Returns the tags associated with a file system. The order of tags returned in the response of one DescribeTags call and the order of tags returned across the responses of a multiple-call iteration (when using pagination) is unspecified. This operation requires permissions for the elasticfilesystem:DescribeTags action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.describeTags({ fileSystemId: "some example string" });
  // TODO: Handle 'response' of type DescribeTagsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeTagsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.describeTags({ fileSystemId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeTagsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>fileSystemId</code> | <code>string</code> | The ID of the file system whose tag set you want to retrieve. |
| <code>maxItems?</code> | <code>number</code> | (Optional) The maximum number of file system tags to return in the response. Currently, this number is automatically set to 100, and other values are ignored. The response is paginated at 100 per page if you have more than 100 tags. |
| <code>marker?</code> | <code>string</code> | (Optional) An opaque pagination token returned from a previous DescribeTags operation (String). If present, it specifies to continue the list from where the previous call left off. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeTags(request)`

- **OnSuccess**: <code>[DescribeTagsResponse](src/models/describe-tags-response.ts)</code>
- **OnError**: throws <code>[Operations.DescribeTagsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeTags(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeTagsResponse, Operations.DescribeTagsError&gt;</code>, with `result.value` of type <code>[DescribeTagsResponse](src/models/describe-tags-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEfsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyMountTargetSecurityGroups(request: Operations.ModifyMountTargetSecurityGroupsRequest, options?: RequestOptions): ApiPromise&lt;string, Operations.ModifyMountTargetSecurityGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the set of security groups in effect for a mount target. When you create a mount target, Amazon EFS also creates a new network interface. For more information, see CreateMountTarget. This operation replaces the security groups in effect for the network interface associated with a mount target, with the SecurityGroups provided in the request. This operation requires that the network interface of the mount target has been created and the lifecycle state of the mount target is not deleted. The operation requires permissions for the following actions: elasticfilesystem:ModifyMountTargetSecurityGroups action on the mount target's file system. ec2:ModifyNetworkInterfaceAttribute action on the mount target's network interface.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.modifyMountTargetSecurityGroups({
    mountTargetId: "some example string",
    body: { securityGroups: ["sg-abcd1234"] },
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Operations.ModifyMountTargetSecurityGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .modifyMountTargetSecurityGroups({
    mountTargetId: "some example string",
    body: { securityGroups: ["sg-abcd1234"] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>mountTargetId</code> | <code>string</code> | The ID of the mount target whose security groups you want to modify. |
| <code>body?</code> | <code>[MountTargetsSecurityGroups201521Request](src/models/mount-targets-security-groups201521-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.modifyMountTargetSecurityGroups(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Operations.ModifyMountTargetSecurityGroupsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.modifyMountTargetSecurityGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Operations.ModifyMountTargetSecurityGroupsError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEfsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putAccountPreferences(request?: Operations.PutAccountPreferencesRequest, options?: RequestOptions): ApiPromise&lt;PutAccountPreferencesResponse, Operations.PutAccountPreferencesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Use this operation to set the account preference in the current Amazon Web Services Region to use long 17 character (63 bit) or short 8 character (32 bit) resource IDs for new EFS file system and mount target resources. All existing resource IDs are not affected by any changes you make. You can set the ID preference during the opt-in period as EFS transitions to long resource IDs. For more information, see Managing Amazon EFS resource IDs. Starting in October, 2021, you will receive an error if you try to set the account preference to use the short 8 character format resource ID. Contact Amazon Web Services support if you receive an error and must use short IDs for file system and mount target resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.putAccountPreferences();
  // TODO: Handle 'response' of type PutAccountPreferencesResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutAccountPreferencesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.putAccountPreferences().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PutAccountPreferencesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AccountPreferences201521Request](src/models/account-preferences201521-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putAccountPreferences(request)`

- **OnSuccess**: <code>[PutAccountPreferencesResponse](src/models/put-account-preferences-response.ts)</code>
- **OnError**: throws <code>[Operations.PutAccountPreferencesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putAccountPreferences(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PutAccountPreferencesResponse, Operations.PutAccountPreferencesError&gt;</code>, with `result.value` of type <code>[PutAccountPreferencesResponse](src/models/put-account-preferences-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEfsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putBackupPolicy(request: Operations.PutBackupPolicyRequest, options?: RequestOptions): ApiPromise&lt;BackupPolicyDescription, Operations.PutBackupPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the file system's backup policy. Use this action to start or stop automatic backups of the file system.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.putBackupPolicy({ fileSystemId: "some example string" });
  // TODO: Handle 'response' of type BackupPolicyDescription
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutBackupPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.putBackupPolicy({ fileSystemId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BackupPolicyDescription
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>fileSystemId</code> | <code>string</code> | Specifies which EFS file system to update the backup policy for. |
| <code>body?</code> | <code>[FileSystemsBackupPolicy201521Request](src/models/file-systems-backup-policy201521-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putBackupPolicy(request)`

- **OnSuccess**: <code>[BackupPolicyDescription](src/models/backup-policy-description.ts)</code>
- **OnError**: throws <code>[Operations.PutBackupPolicyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putBackupPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BackupPolicyDescription, Operations.PutBackupPolicyError&gt;</code>, with `result.value` of type <code>[BackupPolicyDescription](src/models/backup-policy-description.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEfsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putLifecycleConfiguration(request: Operations.PutLifecycleConfigurationRequest, options?: RequestOptions): ApiPromise&lt;LifecycleConfigurationDescription, Operations.PutLifecycleConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Use this action to manage storage for your file system. A LifecycleConfiguration consists of one or more LifecyclePolicy objects that define the following: TransitionToIA – When to move files in the file system from primary storage (Standard storage class) into the Infrequent Access (IA) storage. TransitionToArchive – When to move files in the file system from their current storage class (either IA or Standard storage) into the Archive storage. File systems cannot transition into Archive storage before transitioning into IA storage. Therefore, TransitionToArchive must either not be set or must be later than TransitionToIA. The Archive storage class is available only for file systems that use the Elastic throughput mode and the General Purpose performance mode. TransitionToPrimaryStorageClass – Whether to move files in the file system back to primary storage (Standard storage class) after they are accessed in IA or Archive storage. For more information, see Managing file system storage. Each Amazon EFS file system supports one lifecycle configuration, which applies to all files in the file system. If a LifecycleConfiguration object already exists for the specified file system, a Put

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.putLifecycleConfiguration({
    fileSystemId: "some example string",
    body: { lifecyclePolicies: [{ transitionToIa: TransitionToIa.After30Days }] },
  });
  // TODO: Handle 'response' of type LifecycleConfigurationDescription
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutLifecycleConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .putLifecycleConfiguration({
    fileSystemId: "some example string",
    body: { lifecyclePolicies: [{ transitionToIa: TransitionToIa.After30Days }] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type LifecycleConfigurationDescription
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>fileSystemId</code> | <code>string</code> | The ID of the file system for which you are creating the LifecycleConfiguration object (String). |
| <code>body?</code> | <code>[FileSystemsLifecycleConfiguration201521Request](src/models/file-systems-lifecycle-configuration201521-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putLifecycleConfiguration(request)`

- **OnSuccess**: <code>[LifecycleConfigurationDescription](src/models/lifecycle-configuration-description.ts)</code>
- **OnError**: throws <code>[Operations.PutLifecycleConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putLifecycleConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;LifecycleConfigurationDescription, Operations.PutLifecycleConfigurationError&gt;</code>, with `result.value` of type <code>[LifecycleConfigurationDescription](src/models/lifecycle-configuration-description.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEfsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateFileSystemProtection(request: Operations.UpdateFileSystemProtectionRequest, options?: RequestOptions): ApiPromise&lt;FileSystemProtectionDescription, Operations.UpdateFileSystemProtectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates protection on the file system. This operation requires permissions for the elasticfilesystem:UpdateFileSystemProtection action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.updateFileSystemProtection({
    fileSystemId: "some example string",
  });
  // TODO: Handle 'response' of type FileSystemProtectionDescription
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateFileSystemProtectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateFileSystemProtection({ fileSystemId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FileSystemProtectionDescription
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>fileSystemId</code> | <code>string</code> | The ID of the file system to update. |
| <code>body?</code> | <code>[FileSystemsProtection201521Request](src/models/file-systems-protection201521-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateFileSystemProtection(request)`

- **OnSuccess**: <code>[FileSystemProtectionDescription](src/models/file-system-protection-description.ts)</code>
- **OnError**: throws <code>[Operations.UpdateFileSystemProtectionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateFileSystemProtection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FileSystemProtectionDescription, Operations.UpdateFileSystemProtectionError&gt;</code>, with `result.value` of type <code>[FileSystemProtectionDescription](src/models/file-system-protection-description.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEfsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Policy

> Source: [Policy](src/resources/policy.ts)

<details>
<summary><code>deleteFileSystemPolicy(request: Policy.DeleteFileSystemPolicyRequest, options?: RequestOptions): ApiPromise&lt;string, Policy.DeleteFileSystemPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the FileSystemPolicy for the specified file system. The default FileSystemPolicy goes into effect once the existing policy is deleted. For more information about the default file system policy, see Using Resource-based Policies with EFS. This operation requires permissions for the elasticfilesystem:DeleteFileSystemPolicy action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.policy.deleteFileSystemPolicy({ fileSystemId: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Policy.DeleteFileSystemPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policy
  .deleteFileSystemPolicy({ fileSystemId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>fileSystemId</code> | <code>string</code> | Specifies the EFS file system for which to delete the FileSystemPolicy. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policy.deleteFileSystemPolicy(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Policy.DeleteFileSystemPolicyError](src/resources/policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policy.deleteFileSystemPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Policy.DeleteFileSystemPolicyError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEfsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeFileSystemPolicy(request: Policy.DescribeFileSystemPolicyRequest, options?: RequestOptions): ApiPromise&lt;FileSystemPolicyDescription, Policy.DescribeFileSystemPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the FileSystemPolicy for the specified EFS file system. This operation requires permissions for the elasticfilesystem:DescribeFileSystemPolicy action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.policy.describeFileSystemPolicy({ fileSystemId: "some example string" });
  // TODO: Handle 'response' of type FileSystemPolicyDescription
} catch (err) {
  // TODO: Handle 'err' of type Policy.DescribeFileSystemPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policy
  .describeFileSystemPolicy({ fileSystemId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FileSystemPolicyDescription
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>fileSystemId</code> | <code>string</code> | Specifies which EFS file system to retrieve the FileSystemPolicy for. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policy.describeFileSystemPolicy(request)`

- **OnSuccess**: <code>[FileSystemPolicyDescription](src/models/file-system-policy-description.ts)</code>
- **OnError**: throws <code>[Policy.DescribeFileSystemPolicyError](src/resources/policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policy.describeFileSystemPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FileSystemPolicyDescription, Policy.DescribeFileSystemPolicyError&gt;</code>, with `result.value` of type <code>[FileSystemPolicyDescription](src/models/file-system-policy-description.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEfsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putFileSystemPolicy(request: Policy.PutFileSystemPolicyRequest, options?: RequestOptions): ApiPromise&lt;FileSystemPolicyDescription, Policy.PutFileSystemPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Applies an Amazon EFS FileSystemPolicy to an Amazon EFS file system. A file system policy is an IAM resource-based policy and can contain multiple policy statements. A file system always has exactly one file system policy, which can be the default policy or an explicit policy set or updated using this API operation. EFS file system policies have a 20,000 character limit. When an explicit policy is set, it overrides the default policy. For more information about the default file system policy, see Default EFS file system policy. EFS file system policies have a 20,000 character limit. This operation requires permissions for the elasticfilesystem:PutFileSystemPolicy action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.policy.putFileSystemPolicy({ fileSystemId: "some example string" });
  // TODO: Handle 'response' of type FileSystemPolicyDescription
} catch (err) {
  // TODO: Handle 'err' of type Policy.PutFileSystemPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.policy.putFileSystemPolicy({ fileSystemId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type FileSystemPolicyDescription
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>fileSystemId</code> | <code>string</code> | The ID of the EFS file system that you want to create or update the FileSystemPolicy for. |
| <code>body?</code> | <code>[FileSystemsPolicy201521Request](src/models/file-systems-policy201521-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.policy.putFileSystemPolicy(request)`

- **OnSuccess**: <code>[FileSystemPolicyDescription](src/models/file-system-policy-description.ts)</code>
- **OnError**: throws <code>[Policy.PutFileSystemPolicyError](src/resources/policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.policy.putFileSystemPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;FileSystemPolicyDescription, Policy.PutFileSystemPolicyError&gt;</code>, with `result.value` of type <code>[FileSystemPolicyDescription](src/models/file-system-policy-description.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEfsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ResourceTags

> Source: [ResourceTags](src/resources/resource-tags.ts)

<details>
<summary><code>listTagsForResource(request: ResourceTags.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceResponse, ResourceTags.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all tags for a top-level EFS resource. You must provide the ID of the resource that you want to retrieve the tags for. This operation requires permissions for the elasticfilesystem:DescribeAccessPoints action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.resourceTags.listTagsForResource({ resourceId: "some example string" });
  // TODO: Handle 'response' of type ListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type ResourceTags.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resourceTags
  .listTagsForResource({ resourceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceId</code> | <code>string</code> | Specifies the EFS resource you want to retrieve tags for. You can retrieve tags for EFS file systems and access points using this API endpoint. |
| <code>maxResults?</code> | <code>number</code> | (Optional) Specifies the maximum number of tag objects to return in the response. The default value is 100. |
| <code>nextToken?</code> | <code>string</code> | (Optional) You can use NextToken in a subsequent request to fetch the next page of access point descriptions if the response payload was paginated. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resourceTags.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[ResourceTags.ListTagsForResourceError](src/resources/resource-tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resourceTags.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceResponse, ResourceTags.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEfsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: ResourceTags.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;string, ResourceTags.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a tag for an EFS resource. You can create tags for EFS file systems and access points using this API operation. This operation requires permissions for the elasticfilesystem:TagResource action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.resourceTags.tagResource({ resourceId: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type ResourceTags.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resourceTags.tagResource({ resourceId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceId</code> | <code>string</code> | The ID specifying the EFS resource that you want to create a tag for. |
| <code>body?</code> | <code>[ResourceTags201521Request](src/models/resource-tags201521-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resourceTags.tagResource(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[ResourceTags.TagResourceError](src/resources/resource-tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resourceTags.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, ResourceTags.TagResourceError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEfsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: ResourceTags.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;string, ResourceTags.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes tags from an EFS resource. You can remove tags from EFS file systems and access points using this API operation. This operation requires permissions for the elasticfilesystem:UntagResource action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.resourceTags.untagResource({
    resourceId: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type ResourceTags.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resourceTags
  .untagResource({ resourceId: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceId</code> | <code>string</code> | Specifies the EFS resource that you want to remove tags from. |
| <code>tagKeys</code> | <code>string[]</code> | The keys of the key-value tag pairs that you want to remove from the specified EFS resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resourceTags.untagResource(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[ResourceTags.UntagResourceError](src/resources/resource-tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resourceTags.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, ResourceTags.UntagResourceError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonEfsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

