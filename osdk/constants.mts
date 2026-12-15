export const REPO_FULL_NAME = "cloud-itonami/app-itonami-shukubo" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-shukubo-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.shukubopilgrimlodging" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiShukubo" as const;
export const ONTOLOGY_DISPLAY_NAME = "Shukubo Pilgrim-Lodging Commons" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the Itonami pilgrim-lodging commons, coordinating hospitality, internal stays, and external self-book handoffs without commission, surge pricing, or person scoring." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/shukubo-pilgrim-lodging-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PilgrimLodgingStay": "stayId",
  "HospitalityArrangement": "arrangementId",
  "SelfBookHandoff": "handoffId",
  "ShukuboFacility": "facilityId",
  "SocialPostRecord": "postId"
} as const;
export const ACTION_BINDINGS = {
  "register-pilgrim-stay": {
    "objectType": "PilgrimLodgingStay",
    "primaryKey": "stayId"
  },
  "confirm-hospitality-arrangement": {
    "objectType": "HospitalityArrangement",
    "primaryKey": "arrangementId"
  },
  "reconcile-self-book-handoff": {
    "objectType": "SelfBookHandoff",
    "primaryKey": "handoffId"
  },
  "activate-shukubo-facility": {
    "objectType": "ShukuboFacility",
    "primaryKey": "facilityId"
  },
  "publish-social-post": {
    "objectType": "SocialPostRecord",
    "primaryKey": "postId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
