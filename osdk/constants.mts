export const REPO_FULL_NAME = "cloud-itonami/app-itonami-aidesk" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-aidesk-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.aideskedgebff" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAidesk" as const;
export const ONTOLOGY_DISPLAY_NAME = "AI Design Desk Edge BFF" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Cloudflare Worker BFF layer of AI Design Desk, governing edge routing, request envelope handling, view rendering, and worker lifecycle for the aidesk appview." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "VerificationClaim": "entityId",
  "SmokeTestRun": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "activate-edge-route": {
    "objectType": "EdgeRoute",
    "primaryKey": "entityId"
  },
  "deprecate-view-page": {
    "objectType": "ViewPage",
    "primaryKey": "entityId"
  },
  "compile-worker-bundle": {
    "objectType": "WorkerBundle",
    "primaryKey": "entityId"
  },
  "verify-migration-claims": {
    "objectType": "MigrationRecord",
    "primaryKey": "entityId"
  },
  "execute-smoke-test": {
    "objectType": "SmokeTestRun",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
