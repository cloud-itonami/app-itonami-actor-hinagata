<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-actor-hinagata — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-actor-hinagata-v1`
- **Display Name**: Hinagata Legal Template Commons
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `hinagataLegalTemplateCommonsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `hinagataLegalTemplateCommonsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `LegalTemplate` (PK: `entityId`) — A content-addressed legal document template (contract, agreement, or covenant) composed of reusable clauses, each bound to the actual public statute it rests on.
- `Clause` (PK: `entityId`) — A reusable legal clause decomposed from a template, bound to the actual public statute it rests on.
- `StatuteCitation` (PK: `entityId`) — A reference to an actual public statute that a clause is bound to, enabling statute-reach verification.
- `EsignEnvelope` (PK: `entityId`) — An electronic signature envelope that wraps a legal template for execution, tracking signature lifecycle from initiation to completion.
- `MaturityRecord` (PK: `entityId`) — A maturity assessment record tracking the governance level (R0–R3) of a legal template or clause within the commons.
- `PublicationSnapshot` (PK: `entityId`) — A content-addressed snapshot of the commons state at a given point in time, enabling reproducible publication and rollback.
