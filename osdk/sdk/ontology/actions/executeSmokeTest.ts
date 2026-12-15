import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeSmokeTest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    durationMs: {
      displayName: 'DurationMs';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    endpointUrl: {
      displayName: 'EndpointUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isPassed: {
      displayName: 'IsPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    responseStatus: {
      displayName: 'ResponseStatus';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    runTimestamp: {
      displayName: 'RunTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Invokes scripts/smoke-worker.kotoba against the target endpoint and records responseStatus, isPassed, and durationMs.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly durationMs?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endpointUrl: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly responseStatus: ActionParam.PrimitiveType<'integer'>;

    readonly runTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Invokes scripts/smoke-worker.kotoba against the target endpoint and records responseStatus, isPassed, and durationMs.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeSmokeTest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeSmokeTest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Invokes scripts/smoke-worker.kotoba against the target endpoint and records responseStatus, isPassed, and durationMs.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [durationMs]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} endpointUrl
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPassed]
 * @param {ActionParam.PrimitiveType<"integer">} responseStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} runTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeSmokeTest extends ActionDefinition<executeSmokeTest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeSmokeTest';
    description: 'Invokes scripts/smoke-worker.kotoba against the target endpoint and records responseStatus, isPassed, and durationMs.';
    displayName: 'Execute Smoke Test';
    modifiedEntities: {
      SmokeTestRun: {
        created: true;
        modified: false;
      };
    };
    parameters: executeSmokeTest.ParamsDefinition;
    rid: 'ri.action.execute-smoke-test';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-smoke-test';

    signatures: executeSmokeTest.Signatures;
  };
  apiName: 'executeSmokeTest';
  type: 'action';
  unsanitizedApiName: 'execute-smoke-test';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeSmokeTest: executeSmokeTest = {
  apiName: 'executeSmokeTest',
  type: 'action',
  unsanitizedApiName: 'execute-smoke-test',
  osdkMetadata: $osdkMetadata,
};
