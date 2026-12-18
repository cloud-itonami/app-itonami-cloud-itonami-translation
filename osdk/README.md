<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cloud-itonami-translation — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-translat-v1`
- **Display Name**: TRANSLATION Canonical Taxonomy
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.BunruiTaikeiScheme`
- **Cross-Ontology Links (2)**: `translationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `translationToCanonicalParent` -> `oac.BunruiTaikeiScheme`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (4)
- `TranslationSchemeEntry` (PK: `schemeEntryId`) — Confirmed canonical scheme entry aligned to oac.BunruiTaikeiScheme (TRANSLATION).
- `TranslationConceptNode` (PK: `conceptNodeId`) — Deterministic classification node implementing oac.ContentAddressedArtifact.
- `TranslationCrosswalkEdge` (PK: `crosswalkEdgeId`) — Deterministic typed crosswalk link connecting TRANSLATION concepts to external registries.
- `TranslationReceipt` (PK: `receiptId`) — Content-addressed CARv2 / B2 persistence receipt for TRANSLATION.
