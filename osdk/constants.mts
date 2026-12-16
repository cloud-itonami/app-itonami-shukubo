export const REPO_FULL_NAME = "cloud-itonami/app-itonami-shukubo" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-shukubo-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.shukubopilgrimlodging" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiShukubo" as const;
export const ONTOLOGY_DISPLAY_NAME = "Shukubo Pilgrim-Lodging Commons" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for on-demand pilgrim lodging coordination, hospitality arrangements, self-book handoffs, and social presence within the Itonami public-operations plane." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "shukuboPilgrimLodgingToRepositoryAnchor",
    "fromObject": "ShukuboFacility",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "shukuboPilgrimLodgingToCanonicalParent",
    "fromObject": "ShukuboFacility",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/shukubo-pilgrim-lodging-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ShukuboFacility": "entityId",
  "PilgrimLodgingStay": "entityId",
  "HospitalityArrangement": "entityId",
  "SelfBookHandoff": "entityId",
  "SocialPostRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "activate-shukubo-facility": {
    "objectType": "ShukuboFacility",
    "primaryKey": "entityId"
  },
  "register-pilgrim-stay": {
    "objectType": "PilgrimLodgingStay",
    "primaryKey": "entityId"
  },
  "confirm-hospitality-arrangement": {
    "objectType": "HospitalityArrangement",
    "primaryKey": "entityId"
  },
  "reconcile-self-book-handoff": {
    "objectType": "SelfBookHandoff",
    "primaryKey": "entityId"
  },
  "publish-social-post": {
    "objectType": "SocialPostRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
