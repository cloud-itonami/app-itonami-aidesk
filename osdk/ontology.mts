import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-aidesk under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objEdgeRoute = defineObject({
  apiName: "EdgeRoute",
  displayName: "Edge Route",
  pluralDisplayName: "Edge Routes",
  description: "A routing decision record that determines which handler responds to an incoming request, including envelope and header logic.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    routePath: str(),
    handlerRef: str(),
    envelopeMode: str(),
    isActive: bool(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objViewPage = defineObject({
  apiName: "ViewPage",
  displayName: "View Page",
  pluralDisplayName: "View Pages",
  description: "A hiccup-rendered page definition from jp-go-dds, representing a viewable screen in the aidesk appview.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pageName: str(),
    renderFn: str(),
    layoutVariant: str(),
    isTestable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkerBundle = defineObject({
  apiName: "WorkerBundle",
  displayName: "Worker Bundle",
  pluralDisplayName: "Worker Bundles",
  description: "The compiled ClojureScript bundle deployed as the Cloudflare Worker entry point, referenced by wrangler.jsonc main.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bundlePath: str(),
    sourceModules: str(),
    buildTarget: str(),
    isDeployable: bool(),
    builtAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationRecord = defineObject({
  apiName: "MigrationRecord",
  displayName: "Migration Record",
  pluralDisplayName: "Migration Records",
  description: "A record of a migration event, such as the TypeScript/Svelte to ClojureScript transition documented in ADR-0001.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    migrationName: str(),
    adrRef: str(),
    migrationDate: ts(),
    isComplete: bool(),
    affectedModules: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVerificationClaim = defineObject({
  apiName: "VerificationClaim",
  displayName: "Verification Claim",
  pluralDisplayName: "Verification Claims",
  description: "A claim about repository state that is machine-verified by scripts/verify-docs-claims, ensuring no hand-typed values exist.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    claimText: str(),
    verificationScript: str(),
    isVerified: bool(),
    lastVerifiedAt: ts(),
    claimVersion: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSmokeTestRun = defineObject({
  apiName: "SmokeTestRun",
  displayName: "Smoke Test Run",
  pluralDisplayName: "Smoke Test Runs",
  description: "A record of a smoke-worker.kotoba execution against the deployed worker, capturing pass/fail and timing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runTimestamp: ts(),
    endpointUrl: str(),
    responseStatus: int(),
    isPassed: bool(),
    durationMs: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRouteServesPage = defineLink({
  apiName: "routeServesPage",
  one: {
    object: objEdgeRoute,
    metadata: {
      apiName: "servedPages",
      displayName: "servedPages",
      pluralDisplayName: "servedPages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objViewPage,
    metadata: {
      apiName: "servingRoute",
      displayName: "servingRoute",
      pluralDisplayName: "servingRoute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBundleContainsRoute = defineLink({
  apiName: "bundleContainsRoute",
  one: {
    object: objWorkerBundle,
    metadata: {
      apiName: "containedRoutes",
      displayName: "containedRoutes",
      pluralDisplayName: "containedRoutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEdgeRoute,
    metadata: {
      apiName: "containingBundle",
      displayName: "containingBundle",
      pluralDisplayName: "containingBundle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationAffectsBundle = defineLink({
  apiName: "migrationAffectsBundle",
  one: {
    object: objMigrationRecord,
    metadata: {
      apiName: "affectedBundles",
      displayName: "affectedBundles",
      pluralDisplayName: "affectedBundles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkerBundle,
    metadata: {
      apiName: "migrationRecord",
      displayName: "migrationRecord",
      pluralDisplayName: "migrationRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkClaimVerifiesBundle = defineLink({
  apiName: "claimVerifiesBundle",
  one: {
    object: objVerificationClaim,
    metadata: {
      apiName: "verifiedBundles",
      displayName: "verifiedBundles",
      pluralDisplayName: "verifiedBundles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkerBundle,
    metadata: {
      apiName: "verifyingClaim",
      displayName: "verifyingClaim",
      pluralDisplayName: "verifyingClaim",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSmokeTestTargetsBundle = defineLink({
  apiName: "smokeTestTargetsBundle",
  one: {
    object: objSmokeTestRun,
    metadata: {
      apiName: "targetBundles",
      displayName: "targetBundles",
      pluralDisplayName: "targetBundles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkerBundle,
    metadata: {
      apiName: "targetingRun",
      displayName: "targetingRun",
      pluralDisplayName: "targetingRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionActivateEdgeRoute = defineCreateObjectAction({
  objectType: objEdgeRoute,
  apiName: "activate-edge-route",
  displayName: "Activate Edge Route",
  description: "Sets isActive to true on an EdgeRoute, enabling it to respond to incoming requests.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    routePath: reqStr(),
    handlerRef: reqStr(),
    envelopeMode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeprecateViewPage = defineCreateObjectAction({
  objectType: objViewPage,
  apiName: "deprecate-view-page",
  displayName: "Deprecate View Page",
  description: "Marks a ViewPage as no longer served by setting isTestable to false and logging the deprecation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pageName: reqStr(),
    renderFn: reqStr(),
    layoutVariant: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompileWorkerBundle = defineCreateObjectAction({
  objectType: objWorkerBundle,
  apiName: "compile-worker-bundle",
  displayName: "Compile Worker Bundle",
  description: "Triggers a shadow-cljs compilation, updating bundlePath, sourceModules, and builtAt on the WorkerBundle.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bundlePath: reqStr(),
    sourceModules: reqStr(),
    buildTarget: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyMigrationClaims = defineCreateObjectAction({
  objectType: objMigrationRecord,
  apiName: "verify-migration-claims",
  displayName: "Verify Migration Claims",
  description: "Runs verify-docs-claims against the MigrationRecord and updates isComplete and lastVerifiedAt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    migrationName: reqStr(),
    adrRef: reqStr(),
    migrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteSmokeTest = defineCreateObjectAction({
  objectType: objSmokeTestRun,
  apiName: "execute-smoke-test",
  displayName: "Execute Smoke Test",
  description: "Invokes scripts/smoke-worker.kotoba against the target endpoint and records responseStatus, isPassed, and durationMs.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runTimestamp: reqTs(),
    endpointUrl: reqStr(),
    responseStatus: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
