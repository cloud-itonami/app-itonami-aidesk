import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EdgeRoute } from './EdgeRoute.js';
import type { MigrationRecord } from './MigrationRecord.js';
import type { VerificationClaim } from './VerificationClaim.js';
import type { SmokeTestRun } from './SmokeTestRun.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace WorkerBundle {
  export type PropertyKeys =
    | 'buildTarget'
    | 'builtAt'
    | 'bundlePath'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isDeployable'
    | 'sourceModules'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly containedRoutes: EdgeRoute.ObjectSet;
    readonly migrationRecord: $SingleLinkAccessor<MigrationRecord>;
    readonly targetingRun: $SingleLinkAccessor<SmokeTestRun>;
    readonly verifyingClaim: $SingleLinkAccessor<VerificationClaim>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BuildTarget'
     */
    readonly buildTarget: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BuiltAt'
     */
    readonly builtAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BundlePath'
     */
    readonly bundlePath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsDeployable'
     */
    readonly isDeployable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceModules'
     */
    readonly sourceModules: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<WorkerBundle, WorkerBundle.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WorkerBundle.Props = keyof WorkerBundle.Props,
  > = $Osdk.Instance<WorkerBundle, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WorkerBundle.Props = keyof WorkerBundle.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WorkerBundle extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WorkerBundle';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WorkerBundle.ObjectSet;
    props: WorkerBundle.Props;
    linksType: WorkerBundle.Links;
    strictProps: WorkerBundle.StrictProps;
    requiredProps: 'entityId';
    apiName: 'WorkerBundle';
    description: 'The compiled ClojureScript bundle deployed as the Cloudflare Worker entry point, referenced by wrangler.jsonc main.';
    displayName: 'Worker Bundle';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      containedRoutes: $ObjectMetadata.Link<EdgeRoute, true>;
      migrationRecord: $ObjectMetadata.Link<MigrationRecord, false>;
      targetingRun: $ObjectMetadata.Link<SmokeTestRun, false>;
      verifyingClaim: $ObjectMetadata.Link<VerificationClaim, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BuildTarget'
       */
      buildTarget: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BuiltAt'
       */
      builtAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BundlePath'
       */
      bundlePath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsDeployable'
       */
      isDeployable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceModules'
       */
      sourceModules: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.WorkerBundle';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const WorkerBundle = {
  type: 'object',
  apiName: 'WorkerBundle',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WorkerBundle',
  },
} satisfies WorkerBundle & { internalDoNotUseMetadata: { rid: string } } as WorkerBundle;
