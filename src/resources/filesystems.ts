import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { badRequestSchema, type BadRequest } from "../models/bad-request.js";
import {
  describeFileSystemsResponseSchema,
  type DescribeFileSystemsResponse,
} from "../models/describe-file-systems-response.js";
import {
  describeReplicationConfigurationsResponseSchema,
  type DescribeReplicationConfigurationsResponse,
} from "../models/describe-replication-configurations-response.js";
import {
  fileSystemAlreadyExistsSchema,
  type FileSystemAlreadyExists,
} from "../models/file-system-already-exists.js";
import {
  fileSystemDescriptionSchema,
  type FileSystemDescription,
} from "../models/file-system-description.js";
import { fileSystemInUseSchema, type FileSystemInUse } from "../models/file-system-in-use.js";
import {
  fileSystemLimitExceededSchema,
  type FileSystemLimitExceeded,
} from "../models/file-system-limit-exceeded.js";
import { fileSystemNotFoundSchema, type FileSystemNotFound } from "../models/file-system-not-found.js";
import {
  fileSystems201521RequestUpdateFileSystemSchema,
  type FileSystems201521RequestUpdateFileSystem,
} from "../models/file-systems201521-request-update-file-system.js";
import {
  fileSystems201521RequestSchema,
  type FileSystems201521Request,
} from "../models/file-systems201521-request.js";
import {
  incorrectFileSystemLifeCycleStateSchema,
  type IncorrectFileSystemLifeCycleState,
} from "../models/incorrect-file-system-life-cycle-state.js";
import {
  insufficientThroughputCapacitySchema,
  type InsufficientThroughputCapacity,
} from "../models/insufficient-throughput-capacity.js";
import { internalServerErrorSchema, type InternalServerError } from "../models/internal-server-error.js";
import { tooManyRequestsSchema, type TooManyRequests } from "../models/too-many-requests.js";
import type { Servers } from "../servers.js";

export class Filesystems {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create File System
   *
   * @remarks
   * Creates a new, empty file system. The operation requires a creation token in the request that
   * Amazon EFS uses to ensure idempotent creation (calling the operation with same creation token
   * has no effect). If a file system does not currently exist that is owned by the caller's Amazon
   * Web Services account with the specified creation token, this operation does the following:
   * Creates a new, empty file system. The file system will have an Amazon EFS assigned ID, and an
   * initial lifecycle state creating. Returns with the description of the created file system.
   * Otherwise, this operation returns a FileSystemAlreadyExists error with the ID of the existing
   * file system. For basic use cases, you can use a randomly generated UUID for the creation token.
   * The idempotent operation allows you to retry a CreateFileSystem call without risk of creating
   * an extra file system. This can happen when an initial call fails in a way that leaves it
   * uncertain whether or not a file system was actually created. An example might be that a
   * transport level timeout occurred or your connection was reset. As long as you use the same
   * creation token, if the initial call had succeeded in creating a file system, the client c
   *
   * @returns Success
   *
   * @throws {@link Filesystems.CreateFileSystemError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEfsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createFileSystem(
    request: Filesystems.CreateFileSystemRequest = {},
    options?: RequestOptions,
  ): ApiPromise<FileSystemDescription, Filesystems.CreateFileSystemError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/2015-02-01/file-systems"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => fileSystems201521RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: fileSystemDescriptionSchema },
        errorFactory: Filesystems.CreateFileSystemError,
      },
      options,
    );
  }

  /**
   * Delete File System
   *
   * @remarks
   * Deletes a file system, permanently severing access to its contents. Upon return, the file
   * system no longer exists and you can't access any contents of the deleted file system. You need
   * to manually delete mount targets attached to a file system before you can delete an EFS file
   * system. This step is performed for you when you use the Amazon Web Services console to delete a
   * file system. You cannot delete a file system that is part of an EFS replication configuration.
   * You need to delete the replication configuration first. You can't delete a file system that is
   * in use. That is, if the file system has any mount targets, you must first delete them. For more
   * information, see DescribeMountTargets and DeleteMountTarget. The DeleteFileSystem call returns
   * while the file system state is still deleting. You can check the file system deletion status by
   * calling the DescribeFileSystems operation, which returns a list of file systems in your
   * account. If you pass file system ID or creation token for the deleted file system, the
   * DescribeFileSystems returns a 404 FileSystemNotFound error. This operation requires permissions
   * for the elasticfilesystem:DeleteFileSystem action.
   *
   * @returns Success
   *
   * @throws {@link Filesystems.DeleteFileSystemError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEfsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteFileSystem(
    request: Filesystems.DeleteFileSystemRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Filesystems.DeleteFileSystemError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/2015-02-01/file-systems/{FileSystemId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "FileSystemId", value: request.fileSystemId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Filesystems.DeleteFileSystemError,
      },
      options,
    );
  }

  /**
   * Describe File Systems
   *
   * @remarks
   * Returns the description of a specific Amazon EFS file system if either the file system
   * CreationToken or the FileSystemId is provided. Otherwise, it returns descriptions of all file
   * systems owned by the caller's Amazon Web Services account in the Amazon Web Services Region of
   * the endpoint that you're calling. When retrieving all file system descriptions, you can
   * optionally specify the MaxItems parameter to limit the number of descriptions in a response.
   * This number is automatically set to 100. If more file system descriptions remain, Amazon EFS
   * returns a NextMarker, an opaque token, in the response. In this case, you should send a
   * subsequent request with the Marker request parameter set to the value of NextMarker. To
   * retrieve a list of your file system descriptions, this operation is used in an iterative
   * process, where DescribeFileSystems is called first without the Marker and then the operation
   * continues to call it with the Marker parameter set to the value of the NextMarker from the
   * previous response until the response has no NextMarker. The order of file systems returned in
   * the response of one DescribeFileSystems call and the order of file systems returned across the
   * responses of
   *
   * @returns Success
   *
   * @throws {@link Filesystems.DescribeFileSystemsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEfsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeFileSystems(
    request: Filesystems.DescribeFileSystemsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DescribeFileSystemsResponse, Filesystems.DescribeFileSystemsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2015-02-01/file-systems"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "MaxItems", value: request.maxItems, schema: s.optional(s.int()) },
          { name: "Marker", value: request.marker, schema: s.optional(s.string()) },
          { name: "CreationToken", value: request.creationToken, schema: s.optional(s.string()) },
          { name: "FileSystemId", value: request.fileSystemId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeFileSystemsResponseSchema },
        errorFactory: Filesystems.DescribeFileSystemsError,
      },
      options,
    );
  }

  /**
   * Describe Replication Configurations
   *
   * @remarks
   * Retrieves the replication configuration for a specific file system. If a file system is not
   * specified, all of the replication configurations for the Amazon Web Services account in an
   * Amazon Web Services Region are retrieved.
   *
   * @returns Success
   *
   * @throws {@link Filesystems.DescribeReplicationConfigurationsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEfsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeReplicationConfigurations(
    request: Filesystems.DescribeReplicationConfigurationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    DescribeReplicationConfigurationsResponse,
    Filesystems.DescribeReplicationConfigurationsError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2015-02-01/file-systems/replication-configurations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "FileSystemId", value: request.fileSystemId, schema: s.optional(s.string()) },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeReplicationConfigurationsResponseSchema },
        errorFactory: Filesystems.DescribeReplicationConfigurationsError,
      },
      options,
    );
  }

  /**
   * Update File System
   *
   * @remarks
   * Updates the throughput mode or the amount of provisioned throughput of an existing file system.
   *
   * @returns Success
   *
   * @throws {@link Filesystems.UpdateFileSystemError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEfsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateFileSystem(
    request: Filesystems.UpdateFileSystemRequest,
    options?: RequestOptions,
  ): ApiPromise<FileSystemDescription, Filesystems.UpdateFileSystemError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/2015-02-01/file-systems/{FileSystemId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "FileSystemId", value: request.fileSystemId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => fileSystems201521RequestUpdateFileSystemSchema)),
        },
      },
      {
        success: { kind: "json", schema: fileSystemDescriptionSchema },
        errorFactory: Filesystems.UpdateFileSystemError,
      },
      options,
    );
  }
}

export namespace Filesystems {
  export type CreateFileSystemRequest = {
    body?: FileSystems201521Request;
  };

  export class CreateFileSystemError extends ApiError {
    declare readonly payload:
      | Declared<"badRequest", BadRequest>
      | Declared<"fileSystemAlreadyExists", FileSystemAlreadyExists>
      | Declared<"fileSystemLimitExceeded", FileSystemLimitExceeded>
      | Declared<"insufficientThroughputCapacity", InsufficientThroughputCapacity>
      | Declared<"internalServerError", InternalServerError>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateFileSystemError> = [
      { on: 400, kind: "badRequest", decode: { kind: "json", schema: badRequestSchema } },
      {
        on: 409,
        kind: "fileSystemAlreadyExists",
        decode: { kind: "json", schema: fileSystemAlreadyExistsSchema },
      },
      {
        on: 403,
        kind: "fileSystemLimitExceeded",
        decode: { kind: "json", schema: fileSystemLimitExceededSchema },
      },
      {
        on: 503,
        kind: "insufficientThroughputCapacity",
        decode: { kind: "json", schema: insufficientThroughputCapacitySchema },
      },
      { on: 500, kind: "internalServerError", decode: { kind: "json", schema: internalServerErrorSchema } },
    ];
  }

  export type DeleteFileSystemRequest = {
    /** The ID of the file system you want to delete. */
    fileSystemId: string;
  };

  export class DeleteFileSystemError extends ApiError {
    declare readonly payload:
      | Declared<"badRequest", BadRequest>
      | Declared<"fileSystemInUse", FileSystemInUse>
      | Declared<"fileSystemNotFound", FileSystemNotFound>
      | Declared<"internalServerError", InternalServerError>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteFileSystemError> = [
      { on: 400, kind: "badRequest", decode: { kind: "json", schema: badRequestSchema } },
      { on: 409, kind: "fileSystemInUse", decode: { kind: "json", schema: fileSystemInUseSchema } },
      { on: 404, kind: "fileSystemNotFound", decode: { kind: "json", schema: fileSystemNotFoundSchema } },
      { on: 500, kind: "internalServerError", decode: { kind: "json", schema: internalServerErrorSchema } },
    ];
  }

  export type DescribeFileSystemsRequest = {
    /**
     * (Optional) Specifies the maximum number of file systems to return in the response (integer).
     * This number is automatically set to 100. The response is paginated at 100 per page if you
     * have more than 100 file systems.
     */
    maxItems?: number;
    /**
     * (Optional) Opaque pagination token returned from a previous DescribeFileSystems operation
     * (String). If present, specifies to continue the list from where the returning call had left
     * off.
     */
    marker?: string;
    /**
     * (Optional) Restricts the list to the file system with this creation token (String). You
     * specify a creation token when you create an Amazon EFS file system.
     */
    creationToken?: string;
    /** (Optional) ID of the file system whose description you want to retrieve (String). */
    fileSystemId?: string;
  };

  export class DescribeFileSystemsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequest", BadRequest>
      | Declared<"fileSystemNotFound", FileSystemNotFound>
      | Declared<"internalServerError", InternalServerError>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeFileSystemsError> = [
      { on: 400, kind: "badRequest", decode: { kind: "json", schema: badRequestSchema } },
      { on: 404, kind: "fileSystemNotFound", decode: { kind: "json", schema: fileSystemNotFoundSchema } },
      { on: 500, kind: "internalServerError", decode: { kind: "json", schema: internalServerErrorSchema } },
    ];
  }

  export type DescribeReplicationConfigurationsRequest = {
    /**
     * You can retrieve the replication configuration for a specific file system by providing its
     * file system ID. For cross-account,cross-region replication, an account can only describe the
     * replication configuration for a file system in its own Region.
     */
    fileSystemId?: string;
    /**
     * NextToken is present if the response is paginated. You can use NextToken in a subsequent
     * request to fetch the next page of output.
     */
    nextToken?: string;
    /**
     * (Optional) To limit the number of objects returned in a response, you can specify the
     * MaxItems parameter. The default value is 100.
     */
    maxResults?: number;
  };

  export class DescribeReplicationConfigurationsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequest", BadRequest>
      | Declared<"fileSystemNotFound", FileSystemNotFound>
      | Declared<"internalServerError", InternalServerError>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeReplicationConfigurationsError> = [
      { on: 400, kind: "badRequest", decode: { kind: "json", schema: badRequestSchema } },
      { on: 404, kind: "fileSystemNotFound", decode: { kind: "json", schema: fileSystemNotFoundSchema } },
      { on: 500, kind: "internalServerError", decode: { kind: "json", schema: internalServerErrorSchema } },
    ];
  }

  export type UpdateFileSystemRequest = {
    /** The ID of the file system that you want to update. */
    fileSystemId: string;
    body?: FileSystems201521RequestUpdateFileSystem;
  };

  export class UpdateFileSystemError extends ApiError {
    declare readonly payload:
      | Declared<"badRequest", BadRequest>
      | Declared<"fileSystemNotFound", FileSystemNotFound>
      | Declared<"incorrectFileSystemLifeCycleState", IncorrectFileSystemLifeCycleState>
      | Declared<"insufficientThroughputCapacity", InsufficientThroughputCapacity>
      | Declared<"internalServerError", InternalServerError>
      | Declared<"tooManyRequests", TooManyRequests>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFileSystemError> = [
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
