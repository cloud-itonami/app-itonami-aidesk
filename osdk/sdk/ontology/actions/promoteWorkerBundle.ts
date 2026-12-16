import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteWorkerBundle {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    buildTimestamp: {
      displayName: 'BuildTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    bundleHash: {
      displayName: 'BundleHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    bundleSizeBytes: {
      displayName: 'BundleSizeBytes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isDeployed: {
      displayName: 'IsDeployed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    targetFormat: {
      displayName: 'TargetFormat';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Marks a WorkerBundle as deployed to production and records the promotion timestamp.
   */
  export interface Params {
    readonly buildTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly bundleHash: ActionParam.PrimitiveType<'string'>;

    readonly bundleSizeBytes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDeployed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly targetFormat: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a WorkerBundle as deployed to production and records the promotion timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteWorkerBundle.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteWorkerBundle.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a WorkerBundle as deployed to production and records the promotion timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} buildTimestamp
 * @param {ActionParam.PrimitiveType<"string">} bundleHash
 * @param {ActionParam.PrimitiveType<"integer">} [bundleSizeBytes]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDeployed]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} targetFormat
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteWorkerBundle extends ActionDefinition<promoteWorkerBundle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteWorkerBundle';
    description: 'Marks a WorkerBundle as deployed to production and records the promotion timestamp.';
    displayName: 'Promote Worker Bundle';
    modifiedEntities: {
      WorkerBundle: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteWorkerBundle.ParamsDefinition;
    rid: 'ri.action.promote-worker-bundle';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-worker-bundle';

    signatures: promoteWorkerBundle.Signatures;
  };
  apiName: 'promoteWorkerBundle';
  type: 'action';
  unsanitizedApiName: 'promote-worker-bundle';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteWorkerBundle: promoteWorkerBundle = {
  apiName: 'promoteWorkerBundle',
  type: 'action',
  unsanitizedApiName: 'promote-worker-bundle',
  osdkMetadata: $osdkMetadata,
};
