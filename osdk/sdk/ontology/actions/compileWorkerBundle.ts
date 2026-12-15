import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace compileWorkerBundle {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    buildTarget: {
      displayName: 'BuildTarget';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    builtAt: {
      displayName: 'BuiltAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    bundlePath: {
      displayName: 'BundlePath';
      multiplicity: false;
      nullable: false;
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
    isDeployable: {
      displayName: 'IsDeployable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sourceModules: {
      displayName: 'SourceModules';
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
   * Triggers a shadow-cljs compilation, updating bundlePath, sourceModules, and builtAt on the WorkerBundle.
   */
  export interface Params {
    readonly buildTarget: ActionParam.PrimitiveType<'string'>;

    readonly builtAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly bundlePath: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDeployable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sourceModules: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a shadow-cljs compilation, updating bundlePath, sourceModules, and builtAt on the WorkerBundle.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: compileWorkerBundle.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<compileWorkerBundle.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers a shadow-cljs compilation, updating bundlePath, sourceModules, and builtAt on the WorkerBundle.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} buildTarget
 * @param {ActionParam.PrimitiveType<"timestamp">} [builtAt]
 * @param {ActionParam.PrimitiveType<"string">} bundlePath
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDeployable]
 * @param {ActionParam.PrimitiveType<"string">} sourceModules
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface compileWorkerBundle extends ActionDefinition<compileWorkerBundle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'compileWorkerBundle';
    description: 'Triggers a shadow-cljs compilation, updating bundlePath, sourceModules, and builtAt on the WorkerBundle.';
    displayName: 'Compile Worker Bundle';
    modifiedEntities: {
      WorkerBundle: {
        created: true;
        modified: false;
      };
    };
    parameters: compileWorkerBundle.ParamsDefinition;
    rid: 'ri.action.compile-worker-bundle';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compile-worker-bundle';

    signatures: compileWorkerBundle.Signatures;
  };
  apiName: 'compileWorkerBundle';
  type: 'action';
  unsanitizedApiName: 'compile-worker-bundle';
  osdkMetadata: typeof $osdkMetadata;
}

export const compileWorkerBundle: compileWorkerBundle = {
  apiName: 'compileWorkerBundle',
  type: 'action',
  unsanitizedApiName: 'compile-worker-bundle',
  osdkMetadata: $osdkMetadata,
};
