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
  description: "Common governed interface for cloud-itonami/app-itonami-shukubo under ADR-2608130100 and ADR-0093.",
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

export const objPilgrimLodgingStay = defineObject({
  apiName: "PilgrimLodgingStay",
  displayName: "Pilgrim Lodging Stay",
  pluralDisplayName: "Pilgrim Lodging Stays",
  description: "A booked stay record for a pilgrim at a shukubo facility, tracking occupancy, dates, and hospitality arrangements.",
  primaryKeyPropertyApiName: "stayId",
  titlePropertyApiName: "stayId",
  implementsInterfaces: interfaceMapping,
  properties: {
    stayId: str(),
    pilgrimName: str(),
    checkInDate: ts(),
    checkOutDate: ts(),
    roomNumber: str(),
    isOccupied: bool(),
    facilityId: str(),
    handoffId: str(),
    arrangementId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHospitalityArrangement = defineObject({
  apiName: "HospitalityArrangement",
  displayName: "Hospitality Arrangement",
  pluralDisplayName: "Hospitality Arrangements",
  description: "A hospitality service arrangement such as meal service, sutra chanting session, or guided temple visit linked to a stay.",
  primaryKeyPropertyApiName: "arrangementId",
  titlePropertyApiName: "arrangementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    arrangementId: str(),
    serviceType: str(),
    scheduledTime: ts(),
    isConfirmed: bool(),
    capacity: int(),
    stayId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSelfBookHandoff = defineObject({
  apiName: "SelfBookHandoff",
  displayName: "Self-Book Handoff",
  pluralDisplayName: "Self-Book Handoffs",
  description: "An external self-booking handoff record where a pilgrim independently books through an external platform and hands off to the shukubo system.",
  primaryKeyPropertyApiName: "handoffId",
  titlePropertyApiName: "handoffId",
  implementsInterfaces: interfaceMapping,
  properties: {
    handoffId: str(),
    externalPlatform: str(),
    handoffTimestamp: ts(),
    isReconciled: bool(),
    commissionRate: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShukuboFacility = defineObject({
  apiName: "ShukuboFacility",
  displayName: "Shukubo Facility",
  pluralDisplayName: "Shukubo Facilitys",
  description: "A physical shukubo (pilgrim-lodging) facility within the Itonami public-operations plane, with capacity and operational status.",
  primaryKeyPropertyApiName: "facilityId",
  titlePropertyApiName: "facilityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    facilityId: str(),
    facilityName: str(),
    totalCapacity: int(),
    isActive: bool(),
    lastInspectionDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPostRecord = defineObject({
  apiName: "SocialPostRecord",
  displayName: "Social Post Record",
  pluralDisplayName: "Social Post Records",
  description: "A social media post record managed through the shukubo social state machine, tracking publication lifecycle.",
  primaryKeyPropertyApiName: "postId",
  titlePropertyApiName: "postId",
  implementsInterfaces: interfaceMapping,
  properties: {
    postId: str(),
    postContent: str(),
    publishedAt: ts(),
    isPublished: bool(),
    engagementScore: dbl(),
    facilityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStayHasArrangement = defineLink({
  apiName: "stayHasArrangement",
  one: {
    object: objPilgrimLodgingStay,
    metadata: {
      apiName: "arrangements",
      displayName: "arrangements",
      pluralDisplayName: "arrangements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHospitalityArrangement,
    metadata: {
      apiName: "stay",
      displayName: "stay",
      pluralDisplayName: "stay",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "stayId",
});

export const linkFacilityHostsStay = defineLink({
  apiName: "facilityHostsStay",
  one: {
    object: objShukuboFacility,
    metadata: {
      apiName: "stays",
      displayName: "stays",
      pluralDisplayName: "stays",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPilgrimLodgingStay,
    metadata: {
      apiName: "facility",
      displayName: "facility",
      pluralDisplayName: "facility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "facilityId",
});

export const linkHandoffResolvesToStay = defineLink({
  apiName: "handoffResolvesToStay",
  one: {
    object: objSelfBookHandoff,
    metadata: {
      apiName: "resolvedStays",
      displayName: "resolvedStays",
      pluralDisplayName: "resolvedStays",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPilgrimLodgingStay,
    metadata: {
      apiName: "handoff",
      displayName: "handoff",
      pluralDisplayName: "handoff",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "handoffId",
});

export const linkFacilityPublishesPost = defineLink({
  apiName: "facilityPublishesPost",
  one: {
    object: objShukuboFacility,
    metadata: {
      apiName: "posts",
      displayName: "posts",
      pluralDisplayName: "posts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialPostRecord,
    metadata: {
      apiName: "facility",
      displayName: "facility",
      pluralDisplayName: "facility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "facilityId",
});

export const linkArrangementBelongsToStay = defineLink({
  apiName: "arrangementBelongsToStay",
  one: {
    object: objHospitalityArrangement,
    metadata: {
      apiName: "stay",
      displayName: "stay",
      pluralDisplayName: "stay",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPilgrimLodgingStay,
    metadata: {
      apiName: "arrangements",
      displayName: "arrangements",
      pluralDisplayName: "arrangements",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "arrangementId",
});

export const actionRegisterPilgrimStay = defineCreateObjectAction({
  objectType: objPilgrimLodgingStay,
  apiName: "register-pilgrim-stay",
  displayName: "Register Pilgrim Stay",
  description: "Registers a new pilgrim lodging stay record with check-in and check-out dates, assigning a room and marking occupancy.",
  status: "active",
  parameterConfiguration: {
    stayId: reqStr(),
    pilgrimName: reqStr(),
    checkInDate: reqTs(),
    checkOutDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConfirmHospitalityArrangement = defineCreateObjectAction({
  objectType: objHospitalityArrangement,
  apiName: "confirm-hospitality-arrangement",
  displayName: "Confirm Hospitality Arrangement",
  description: "Confirms a hospitality service arrangement for a pilgrim stay, validating capacity and scheduling constraints.",
  status: "active",
  parameterConfiguration: {
    arrangementId: reqStr(),
    serviceType: reqStr(),
    scheduledTime: reqTs(),
    isConfirmed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReconcileSelfBookHandoff = defineCreateObjectAction({
  objectType: objSelfBookHandoff,
  apiName: "reconcile-self-book-handoff",
  displayName: "Reconcile Self-Book Handoff",
  description: "Reconciles an external self-booking handoff against internal stay records, enforcing the zero-commission invariant.",
  status: "active",
  parameterConfiguration: {
    handoffId: reqStr(),
    externalPlatform: reqStr(),
    handoffTimestamp: reqTs(),
    isReconciled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateShukuboFacility = defineCreateObjectAction({
  objectType: objShukuboFacility,
  apiName: "activate-shukubo-facility",
  displayName: "Activate Shukubo Facility",
  description: "Sets a shukubo facility to active operational status after passing inspection, enabling stay registration.",
  status: "active",
  parameterConfiguration: {
    facilityId: reqStr(),
    facilityName: reqStr(),
    totalCapacity: reqInt(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishSocialPost = defineCreateObjectAction({
  objectType: objSocialPostRecord,
  apiName: "publish-social-post",
  displayName: "Publish Social Post",
  description: "Transitions a social post record through the state machine to published status via the kotoba social state machine.",
  status: "active",
  parameterConfiguration: {
    postId: reqStr(),
    postContent: reqStr(),
    publishedAt: reqTs(),
    isPublished: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
