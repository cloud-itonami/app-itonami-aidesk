import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objEdgeRoute = defineObject({
  apiName: "EdgeRoute",
  displayName: "Edge Route",
  pluralDisplayName: "Edge Routes",
  description: "A Cloudflare Worker route entry point that dispatches requests to the appropriate handler based on path and method.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    routePath: str(),
    httpMethod: str(),
    handlerRef: str(),
    isActive: bool(),
    envelopePolicy: str(),
    lastModified: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objViewPage = defineObject({
  apiName: "ViewPage",
  displayName: "View Page",
  pluralDisplayName: "View Pages",
  description: "A hiccup-rendered page served by the jp-go-dds design system within the aidesk appview.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pageSlug: str(),
    title: str(),
    isDeprecated: bool(),
    renderedAt: ts(),
    designSystemVersion: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkerBundle = defineObject({
  apiName: "WorkerBundle",
  displayName: "Worker Bundle",
  pluralDisplayName: "Worker Bundles",
  description: "A compiled ClojureScript ESM bundle deployed to Cloudflare Workers via wrangler.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bundleHash: str(),
    buildTimestamp: ts(),
    targetFormat: str(),
    bundleSizeBytes: int(),
    isDeployed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationRecord = defineObject({
  apiName: "MigrationRecord",
  displayName: "Migration Record",
  pluralDisplayName: "Migration Records",
  description: "A tracked record of the TypeScript/Svelte to ClojureScript migration per ADR-0001.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    migrationPhase: str(),
    sourceLanguage: str(),
    targetLanguage: str(),
    completedAt: ts(),
    adrReference: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSmokeTestRun = defineObject({
  apiName: "SmokeTestRun",
  displayName: "Smoke Test Run",
  pluralDisplayName: "Smoke Test Runs",
  description: "An execution of the smoke-worker.kotoba script validating worker bundle integrity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runTimestamp: ts(),
    passed: bool(),
    assertionCount: int(),
    failureCount: int(),
    targetBundleId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVerificationClaim = defineObject({
  apiName: "VerificationClaim",
  displayName: "Verification Claim",
  pluralDisplayName: "Verification Claims",
  description: "A machine-verified claim about repository state, computed by verify-docs-claims.kotoba.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    claimText: str(),
    isVerified: bool(),
    verificationDigest: str(),
    verifiedAt: ts(),
    sourceFile: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRouteServesViewPage = defineLink({
  apiName: "routeServesViewPage",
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

export const linkSmokeTestValidatesBundle = defineLink({
  apiName: "smokeTestValidatesBundle",
  one: {
    object: objSmokeTestRun,
    metadata: {
      apiName: "validatedBundles",
      displayName: "validatedBundles",
      pluralDisplayName: "validatedBundles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkerBundle,
    metadata: {
      apiName: "validatingTestRun",
      displayName: "validatingTestRun",
      pluralDisplayName: "validatingTestRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkClaimVerifiesMigration = defineLink({
  apiName: "claimVerifiesMigration",
  one: {
    object: objVerificationClaim,
    metadata: {
      apiName: "verifiedMigrations",
      displayName: "verifiedMigrations",
      pluralDisplayName: "verifiedMigrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMigrationRecord,
    metadata: {
      apiName: "verifyingClaim",
      displayName: "verifyingClaim",
      pluralDisplayName: "verifyingClaim",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPageRendersFromBundle = defineLink({
  apiName: "pageRendersFromBundle",
  one: {
    object: objViewPage,
    metadata: {
      apiName: "renderingBundles",
      displayName: "renderingBundles",
      pluralDisplayName: "renderingBundles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkerBundle,
    metadata: {
      apiName: "renderedByPage",
      displayName: "renderedByPage",
      pluralDisplayName: "renderedByPage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "aideskEdgeBffToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "aideskEdgeBffGovernedRecords",
      displayName: "aideskEdgeBffGovernedRecords",
      pluralDisplayName: "aideskEdgeBffGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEdgeRoute,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "aideskEdgeBffToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "aideskEdgeBffDomainItems",
      displayName: "aideskEdgeBffDomainItems",
      pluralDisplayName: "aideskEdgeBffDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEdgeRoute,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionActivateEdgeRoute = defineCreateObjectAction({
  objectType: objEdgeRoute,
  apiName: "activate-edge-route",
  displayName: "Activate Edge Route",
  description: "Sets isActive to true on an EdgeRoute, enabling it in the deployed worker dispatch table.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    routePath: reqStr(),
    httpMethod: reqStr(),
    handlerRef: reqStr(),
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
  description: "Triggers shadow-cljs compilation and records the resulting bundle hash, size, and timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bundleHash: reqStr(),
    buildTimestamp: reqTs(),
    targetFormat: reqStr(),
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
  description: "Marks a ViewPage as deprecated and configures redirect behavior to its successor page.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pageSlug: reqStr(),
    title: reqStr(),
    isDeprecated: reqBool(),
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
  description: "Runs scripts/smoke-worker.kotoba against the specified WorkerBundle and records pass/fail results.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runTimestamp: reqTs(),
    passed: reqBool(),
    assertionCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyMigrationClaims = defineCreateObjectAction({
  objectType: objVerificationClaim,
  apiName: "verify-migration-claims",
  displayName: "Verify Migration Claims",
  description: "Executes scripts/verify-docs-claims.kotoba to recompute and validate documentation claims against the repository tree.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    claimText: reqStr(),
    isVerified: reqBool(),
    verificationDigest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteWorkerBundle = defineCreateObjectAction({
  objectType: objWorkerBundle,
  apiName: "promote-worker-bundle",
  displayName: "Promote Worker Bundle",
  description: "Marks a WorkerBundle as deployed to production and records the promotion timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bundleHash: reqStr(),
    buildTimestamp: reqTs(),
    targetFormat: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
