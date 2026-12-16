<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-aidesk — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-aidesk-v1`
- **Display Name**: AI Design Desk Edge BFF Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `aideskEdgeBffToRepositoryAnchor` -> `gov.RepositoryAnchor`, `aideskEdgeBffToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `EdgeRoute` (PK: `entityId`) — A Cloudflare Worker route entry point that dispatches requests to the appropriate handler based on path and method.
- `ViewPage` (PK: `entityId`) — A hiccup-rendered page served by the jp-go-dds design system within the aidesk appview.
- `WorkerBundle` (PK: `entityId`) — A compiled ClojureScript ESM bundle deployed to Cloudflare Workers via wrangler.
- `MigrationRecord` (PK: `entityId`) — A tracked record of the TypeScript/Svelte to ClojureScript migration per ADR-0001.
- `SmokeTestRun` (PK: `entityId`) — An execution of the smoke-worker.kotoba script validating worker bundle integrity.
- `VerificationClaim` (PK: `entityId`) — A machine-verified claim about repository state, computed by verify-docs-claims.kotoba.
