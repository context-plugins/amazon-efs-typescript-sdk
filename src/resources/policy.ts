import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { badRequestSchema, type BadRequest } from "../models/bad-request.js";
import { fileSystemNotFoundSchema, type FileSystemNotFound } from "../models/file-system-not-found.js";
import {
  fileSystemPolicyDescriptionSchema,
  type FileSystemPolicyDescription,
} from "../models/file-system-policy-description.js";
import {
  fileSystemsPolicy201521RequestSchema,
  type FileSystemsPolicy201521Request,
} from "../models/file-systems-policy201521-request.js";
import {
  incorrectFileSystemLifeCycleStateSchema,
  type IncorrectFileSystemLifeCycleState,
} from "../models/incorrect-file-system-life-cycle-state.js";
import { internalServerErrorSchema, type InternalServerError } from "../models/internal-server-error.js";
import type { Servers } from "../servers.js";

export class Policy {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete File System Policy
   *
   * @remarks
   * Deletes the FileSystemPolicy for the specified file system. The default FileSystemPolicy goes
   * into effect once the existing policy is deleted. For more information about the default file
   * system policy, see Using Resource-based Policies with EFS. This operation requires permissions
   * for the elasticfilesystem:DeleteFileSystemPolicy action.
   *
   * @returns Success
   *
   * @throws {@link Policy.DeleteFileSystemPolicyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEfsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteFileSystemPolicy(
    request: Policy.DeleteFileSystemPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Policy.DeleteFileSystemPolicyError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/2015-02-01/file-systems/{FileSystemId}/policy"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "FileSystemId", value: request.fileSystemId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Policy.DeleteFileSystemPolicyError,
      },
      options,
    );
  }

  /**
   * Describe File System Policy
   *
   * @remarks
   * Returns the FileSystemPolicy for the specified EFS file system. This operation requires
   * permissions for the elasticfilesystem:DescribeFileSystemPolicy action.
   *
   * @returns Success
   *
   * @throws {@link Policy.DescribeFileSystemPolicyError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEfsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeFileSystemPolicy(
    request: Policy.DescribeFileSystemPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<FileSystemPolicyDescription, Policy.DescribeFileSystemPolicyError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/2015-02-01/file-systems/{FileSystemId}/policy"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "FileSystemId", value: request.fileSystemId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: fileSystemPolicyDescriptionSchema },
        errorFactory: Policy.DescribeFileSystemPolicyError,
      },
      options,
    );
  }

  /**
   * Put File System Policy
   *
   * @remarks
   * Applies an Amazon EFS FileSystemPolicy to an Amazon EFS file system. A file system policy is an
   * IAM resource-based policy and can contain multiple policy statements. A file system always has
   * exactly one file system policy, which can be the default policy or an explicit policy set or
   * updated using this API operation. EFS file system policies have a 20,000 character limit. When
   * an explicit policy is set, it overrides the default policy. For more information about the
   * default file system policy, see Default EFS file system policy. EFS file system policies have a
   * 20,000 character limit. This operation requires permissions for the
   * elasticfilesystem:PutFileSystemPolicy action.
   *
   * @returns Success
   *
   * @throws {@link Policy.PutFileSystemPolicyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonEfsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  putFileSystemPolicy(
    request: Policy.PutFileSystemPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<FileSystemPolicyDescription, Policy.PutFileSystemPolicyError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/2015-02-01/file-systems/{FileSystemId}/policy"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "FileSystemId", value: request.fileSystemId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => fileSystemsPolicy201521RequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: fileSystemPolicyDescriptionSchema },
        errorFactory: Policy.PutFileSystemPolicyError,
      },
      options,
    );
  }
}

export namespace Policy {
  export type DeleteFileSystemPolicyRequest = {
    /** Specifies the EFS file system for which to delete the FileSystemPolicy. */
    fileSystemId: string;
  };

  export class DeleteFileSystemPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"badRequest", BadRequest>
      | Declared<"fileSystemNotFound", FileSystemNotFound>
      | Declared<"incorrectFileSystemLifeCycleState", IncorrectFileSystemLifeCycleState>
      | Declared<"internalServerError", InternalServerError>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteFileSystemPolicyError> = [
      { on: 400, kind: "badRequest", decode: { kind: "json", schema: badRequestSchema } },
      { on: 404, kind: "fileSystemNotFound", decode: { kind: "json", schema: fileSystemNotFoundSchema } },
      {
        on: 409,
        kind: "incorrectFileSystemLifeCycleState",
        decode: { kind: "json", schema: incorrectFileSystemLifeCycleStateSchema },
      },
      { on: 500, kind: "internalServerError", decode: { kind: "json", schema: internalServerErrorSchema } },
    ];
  }

  export type DescribeFileSystemPolicyRequest = {
    /** Specifies which EFS file system to retrieve the FileSystemPolicy for. */
    fileSystemId: string;
  };

  export class DescribeFileSystemPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"badRequest", BadRequest>
      | Declared<"fileSystemNotFound", FileSystemNotFound>
      | Declared<"internalServerError", InternalServerError>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeFileSystemPolicyError> = [
      { on: 400, kind: "badRequest", decode: { kind: "json", schema: badRequestSchema } },
      { on: 404, kind: "fileSystemNotFound", decode: { kind: "json", schema: fileSystemNotFoundSchema } },
      { on: 500, kind: "internalServerError", decode: { kind: "json", schema: internalServerErrorSchema } },
    ];
  }

  export type PutFileSystemPolicyRequest = {
    /** The ID of the EFS file system that you want to create or update the FileSystemPolicy for. */
    fileSystemId: string;
    body?: FileSystemsPolicy201521Request;
  };

  export class PutFileSystemPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"badRequest", BadRequest>
      | Declared<"fileSystemNotFound", FileSystemNotFound>
      | Declared<"incorrectFileSystemLifeCycleState", IncorrectFileSystemLifeCycleState>
      | Declared<"internalServerError", InternalServerError>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutFileSystemPolicyError> = [
      { on: 400, kind: "badRequest", decode: { kind: "json", schema: badRequestSchema } },
      { on: 404, kind: "fileSystemNotFound", decode: { kind: "json", schema: fileSystemNotFoundSchema } },
      {
        on: 409,
        kind: "incorrectFileSystemLifeCycleState",
        decode: { kind: "json", schema: incorrectFileSystemLifeCycleStateSchema },
      },
      { on: 500, kind: "internalServerError", decode: { kind: "json", schema: internalServerErrorSchema } },
    ];
  }
}
