import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessPointAlreadyExistsSchema,
  type AccessPointAlreadyExists,
} from "../models/access-point-already-exists.js";
import {
  accessPointDescriptionSchema,
  type AccessPointDescription,
} from "../models/access-point-description.js";
import {
  accessPointLimitExceededSchema,
  type AccessPointLimitExceeded,
} from "../models/access-point-limit-exceeded.js";
import { accessPointNotFoundSchema, type AccessPointNotFound } from "../models/access-point-not-found.js";
import {
  accessPoints201521RequestSchema,
  type AccessPoints201521Request,
} from "../models/access-points201521-request.js";
import { badRequestSchema, type BadRequest } from "../models/bad-request.js";
import {
  describeAccessPointsResponseSchema,
  type DescribeAccessPointsResponse,
} from "../models/describe-access-points-response.js";
import { fileSystemNotFoundSchema, type FileSystemNotFound } from "../models/file-system-not-found.js";
import { internalServerErrorSchema, type InternalServerError } from "../models/internal-server-error.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class AccessPoints {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Access Point
   *
   * @remarks
   * Creates an EFS access point. An access point is an application-specific view into an EFS file
   * system that applies an operating system user and group, and a file system path, to any file
   * system request made through the access point. The operating system user and group override any
   * identity information provided by the NFS client. The file system path is exposed as the access
   * point's root directory. Applications using the access point can only access data in the
   * application's own directory and any subdirectories. A file system can have a maximum of 10,000
   * access points unless you request an increase. To learn more, see Mounting a file system using
   * EFS access points. If multiple requests to create access points on the same file system are
   * sent in quick succession, and the file system is near the limit of access points, you may
   * experience a throttling response for these requests. This is to ensure that the file system
   * does not exceed the stated access point limit. This operation requires permissions for the
   * elasticfilesystem:CreateAccessPoint action. Access points can be tagged on creation. If tags
   * are specified in the creation action, IAM performs additional authorization on the elasti
   *
   * @returns Success
   *
   * @throws {@link AccessPoints.CreateAccessPointError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEfsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createAccessPoint(
    request: AccessPoints.CreateAccessPointRequest = {},
    options?: RequestOptions,
  ): ApiPromise<AccessPointDescription, AccessPoints.CreateAccessPointError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/2015-02-01/access-points"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => accessPoints201521RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: accessPointDescriptionSchema },
        errorFactory: AccessPoints.CreateAccessPointError,
      },
      options,
    );
  }

  /**
   * Delete Access Point
   *
   * @remarks
   * Deletes the specified access point. After deletion is complete, new clients can no longer
   * connect to the access points. Clients connected to the access point at the time of deletion
   * will continue to function until they terminate their connection. This operation requires
   * permissions for the elasticfilesystem:DeleteAccessPoint action.
   *
   * @returns Success
   *
   * @throws {@link AccessPoints.DeleteAccessPointError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEfsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteAccessPoint(
    request: AccessPoints.DeleteAccessPointRequest,
    options?: RequestOptions,
  ): ApiPromise<string, AccessPoints.DeleteAccessPointError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/2015-02-01/access-points/{AccessPointId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "AccessPointId", value: request.accessPointId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: AccessPoints.DeleteAccessPointError,
      },
      options,
    );
  }

  /**
   * Describe Access Points
   *
   * @remarks
   * Returns the description of a specific Amazon EFS access point if the AccessPointId is provided.
   * If you provide an EFS FileSystemId, it returns descriptions of all access points for that file
   * system. You can provide either an AccessPointId or a FileSystemId in the request, but not both.
   * This operation requires permissions for the elasticfilesystem:DescribeAccessPoints action.
   *
   * @returns Success
   *
   * @throws {@link AccessPoints.DescribeAccessPointsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEfsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeAccessPoints(
    request: AccessPoints.DescribeAccessPointsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DescribeAccessPointsResponse, AccessPoints.DescribeAccessPointsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2015-02-01/access-points"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "AccessPointId", value: request.accessPointId, schema: s.optional(s.string()) },
          { name: "FileSystemId", value: request.fileSystemId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeAccessPointsResponseSchema },
        errorFactory: AccessPoints.DescribeAccessPointsError,
      },
      options,
    );
  }
}

export namespace AccessPoints {
  export type CreateAccessPointRequest = {
    body?: AccessPoints201521Request;
  };

  export class CreateAccessPointError extends ApiError {
    declare readonly payload:
      | Declared<"accessPointAlreadyExists", AccessPointAlreadyExists>
      | Declared<"accessPointLimitExceeded", AccessPointLimitExceeded>
      | Declared<"badRequest", BadRequest>
      | Declared<"fileSystemNotFound", FileSystemNotFound>
      | Declared<"internalServerError", InternalServerError>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAccessPointError> = [
      {
        on: 409,
        kind: "accessPointAlreadyExists",
        decode: { kind: "json", schema: accessPointAlreadyExistsSchema },
      },
      {
        on: 403,
        kind: "accessPointLimitExceeded",
        decode: { kind: "json", schema: accessPointLimitExceededSchema },
      },
      { on: 400, kind: "badRequest", decode: { kind: "json", schema: badRequestSchema } },
      { on: 404, kind: "fileSystemNotFound", decode: { kind: "json", schema: fileSystemNotFoundSchema } },
      { on: 500, kind: "internalServerError", decode: { kind: "json", schema: internalServerErrorSchema } },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DeleteAccessPointRequest = {
    /** The ID of the access point that you want to delete. */
    accessPointId: string;
  };

  export class DeleteAccessPointError extends ApiError {
    declare readonly payload:
      | Declared<"accessPointNotFound", AccessPointNotFound>
      | Declared<"badRequest", BadRequest>
      | Declared<"internalServerError", InternalServerError>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAccessPointError> = [
      { on: 404, kind: "accessPointNotFound", decode: { kind: "json", schema: accessPointNotFoundSchema } },
      { on: 400, kind: "badRequest", decode: { kind: "json", schema: badRequestSchema } },
      { on: 500, kind: "internalServerError", decode: { kind: "json", schema: internalServerErrorSchema } },
    ];
  }

  export type DescribeAccessPointsRequest = {
    /**
     * (Optional) When retrieving all access points for a file system, you can optionally specify
     * the MaxItems parameter to limit the number of objects returned in a response. The default
     * value is 100.
     */
    maxResults?: number;
    /**
     * NextToken is present if the response is paginated. You can use NextMarker in the subsequent
     * request to fetch the next page of access point descriptions.
     */
    nextToken?: string;
    /**
     * (Optional) Specifies an EFS access point to describe in the response; mutually exclusive with
     * FileSystemId.
     */
    accessPointId?: string;
    /**
     * (Optional) If you provide a FileSystemId, EFS returns all access points for that file system;
     * mutually exclusive with AccessPointId.
     */
    fileSystemId?: string;
  };

  export class DescribeAccessPointsError extends ApiError {
    declare readonly payload:
      | Declared<"accessPointNotFound", AccessPointNotFound>
      | Declared<"badRequest", BadRequest>
      | Declared<"internalServerError", InternalServerError>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAccessPointsError> = [
      { on: 404, kind: "accessPointNotFound", decode: { kind: "json", schema: accessPointNotFoundSchema } },
      { on: 400, kind: "badRequest", decode: { kind: "json", schema: badRequestSchema } },
      { on: 500, kind: "internalServerError", decode: { kind: "json", schema: internalServerErrorSchema } },
    ];
  }
}
