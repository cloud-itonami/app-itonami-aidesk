export const REPO_FULL_NAME = "cloud-itonami/app-itonami-aidesk" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-aidesk-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.aideskedgebff" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAidesk" as const;
export const ONTOLOGY_DISPLAY_NAME = "AI Design Desk Edge BFF Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology governing the Cloudflare Worker BFF layer of AI Design Desk, covering edge routing, view rendering, worker bundling, migration tracking, smoke testing, and verification claims." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "aideskEdgeBffToRepositoryAnchor",
    "fromObject": "EdgeRoute",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "aideskEdgeBffToCanonicalParent",
    "fromObject": "EdgeRoute",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/aidesk-edge-bff-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EdgeRoute": "entityId",
  "ViewPage": "entityId",
  "WorkerBundle": "entityId",
  "MigrationRecord": "entityId",
  "SmokeTestRun": "entityId",
  "VerificationClaim": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "activate-edge-route": {
    "objectType": "EdgeRoute",
    "primaryKey": "entityId"
  },
  "compile-worker-bundle": {
    "objectType": "WorkerBundle",
    "primaryKey": "entityId"
  },
  "deprecate-view-page": {
    "objectType": "ViewPage",
    "primaryKey": "entityId"
  },
  "execute-smoke-test": {
    "objectType": "SmokeTestRun",
    "primaryKey": "entityId"
  },
  "verify-migration-claims": {
    "objectType": "VerificationClaim",
    "primaryKey": "entityId"
  },
  "promote-worker-bundle": {
    "objectType": "WorkerBundle",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
