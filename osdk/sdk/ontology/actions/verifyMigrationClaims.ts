import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyMigrationClaims {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adrRef: {
      displayName: 'AdrRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    affectedModules: {
      displayName: 'AffectedModules';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    isComplete: {
      displayName: 'IsComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    migrationDate: {
      displayName: 'MigrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    migrationName: {
      displayName: 'MigrationName';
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
   * Runs verify-docs-claims against the MigrationRecord and updates isComplete and lastVerifiedAt.
   */
  export interface Params {
    readonly adrRef: ActionParam.PrimitiveType<'string'>;

    readonly affectedModules?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly migrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly migrationName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs verify-docs-claims against the MigrationRecord and updates isComplete and lastVerifiedAt.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyMigrationClaims.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyMigrationClaims.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs verify-docs-claims against the MigrationRecord and updates isComplete and lastVerifiedAt.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} adrRef
 * @param {ActionParam.PrimitiveType<"integer">} [affectedModules]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isComplete]
 * @param {ActionParam.PrimitiveType<"timestamp">} migrationDate
 * @param {ActionParam.PrimitiveType<"string">} migrationName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyMigrationClaims extends ActionDefinition<verifyMigrationClaims.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyMigrationClaims';
    description: 'Runs verify-docs-claims against the MigrationRecord and updates isComplete and lastVerifiedAt.';
    displayName: 'Verify Migration Claims';
    modifiedEntities: {
      MigrationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyMigrationClaims.ParamsDefinition;
    rid: 'ri.action.verify-migration-claims';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-migration-claims';

    signatures: verifyMigrationClaims.Signatures;
  };
  apiName: 'verifyMigrationClaims';
  type: 'action';
  unsanitizedApiName: 'verify-migration-claims';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyMigrationClaims: verifyMigrationClaims = {
  apiName: 'verifyMigrationClaims',
  type: 'action',
  unsanitizedApiName: 'verify-migration-claims',
  osdkMetadata: $osdkMetadata,
};
