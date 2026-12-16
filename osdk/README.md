<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-shukubo — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-shukubo-v1`
- **Display Name**: Shukubo Pilgrim-Lodging Commons
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `shukuboPilgrimLodgingToRepositoryAnchor` -> `gov.RepositoryAnchor`, `shukuboPilgrimLodgingToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `ShukuboFacility` (PK: `entityId`) — A registered temple lodging facility that offers pilgrim accommodation under the Itonami hospitality commons.
- `PilgrimLodgingStay` (PK: `entityId`) — A record of a pilgrim's stay at a shukubo facility, tracking occupancy and hospitality delivery.
- `HospitalityArrangement` (PK: `entityId`) — A confirmed hospitality arrangement linking a pilgrim stay to facility resources and services.
- `SelfBookHandoff` (PK: `entityId`) — An external booking handoff record coordinating third-party reservations into the shukubo commons without commission.
- `SocialPostRecord` (PK: `entityId`) — A governed social media post record associated with a shukubo facility or hospitality event.
