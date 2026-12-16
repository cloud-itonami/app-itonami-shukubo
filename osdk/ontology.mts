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

export const objShukuboFacility = defineObject({
  apiName: "ShukuboFacility",
  displayName: "Shukubo Facility",
  pluralDisplayName: "Shukubo Facilitys",
  description: "A registered temple lodging facility that offers pilgrim accommodation under the Itonami hospitality commons.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    facilityName: str(),
    capacity: int(),
    activeStatus: bool(),
    registeredAt: ts(),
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

export const objPilgrimLodgingStay = defineObject({
  apiName: "PilgrimLodgingStay",
  displayName: "Pilgrim Lodging Stay",
  pluralDisplayName: "Pilgrim Lodging Stays",
  description: "A record of a pilgrim's stay at a shukubo facility, tracking occupancy and hospitality delivery.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pilgrimAlias: str(),
    checkInTime: ts(),
    checkOutTime: ts(),
    nightsBooked: int(),
    lodgingActive: bool(),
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

export const objHospitalityArrangement = defineObject({
  apiName: "HospitalityArrangement",
  displayName: "Hospitality Arrangement",
  pluralDisplayName: "Hospitality Arrangements",
  description: "A confirmed hospitality arrangement linking a pilgrim stay to facility resources and services.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    arrangementType: str(),
    confirmedAt: ts(),
    costYen: dbl(),
    arrangementActive: bool(),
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

export const objSelfBookHandoff = defineObject({
  apiName: "SelfBookHandoff",
  displayName: "Self-Book Handoff",
  pluralDisplayName: "Self-Book Handoffs",
  description: "An external booking handoff record coordinating third-party reservations into the shukubo commons without commission.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    externalSource: str(),
    handoffReceivedAt: ts(),
    reconciledAt: ts(),
    reconciliationComplete: bool(),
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

export const objSocialPostRecord = defineObject({
  apiName: "SocialPostRecord",
  displayName: "Social Post Record",
  pluralDisplayName: "Social Post Records",
  description: "A governed social media post record associated with a shukubo facility or hospitality event.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    postContent: str(),
    publishedAt: ts(),
    postActive: bool(),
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
      apiName: "hostingFacility",
      displayName: "hostingFacility",
      pluralDisplayName: "hostingFacility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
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
      apiName: "linkedStay",
      displayName: "linkedStay",
      pluralDisplayName: "linkedStay",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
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
      apiName: "sourceHandoff",
      displayName: "sourceHandoff",
      pluralDisplayName: "sourceHandoff",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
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
      apiName: "publishingFacility",
      displayName: "publishingFacility",
      pluralDisplayName: "publishingFacility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkArrangementReferencedByPost = defineLink({
  apiName: "arrangementReferencedByPost",
  one: {
    object: objHospitalityArrangement,
    metadata: {
      apiName: "referencingPosts",
      displayName: "referencingPosts",
      pluralDisplayName: "referencingPosts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialPostRecord,
    metadata: {
      apiName: "referencedArrangement",
      displayName: "referencedArrangement",
      pluralDisplayName: "referencedArrangement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "shukuboPilgrimLodgingToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "shukuboPilgrimLodgingGovernedRecords",
      displayName: "shukuboPilgrimLodgingGovernedRecords",
      pluralDisplayName: "shukuboPilgrimLodgingGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShukuboFacility,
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
  apiName: "shukuboPilgrimLodgingToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "shukuboPilgrimLodgingDomainItems",
      displayName: "shukuboPilgrimLodgingDomainItems",
      pluralDisplayName: "shukuboPilgrimLodgingDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShukuboFacility,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionActivateShukuboFacility = defineCreateObjectAction({
  objectType: objShukuboFacility,
  apiName: "activate-shukubo-facility",
  displayName: "Activate Shukubo Facility",
  description: "Activates a registered shukubo facility for pilgrim lodging operations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    facilityName: reqStr(),
    capacity: reqInt(),
    activeStatus: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterPilgrimStay = defineCreateObjectAction({
  objectType: objPilgrimLodgingStay,
  apiName: "register-pilgrim-stay",
  displayName: "Register Pilgrim Stay",
  description: "Registers a new pilgrim lodging stay against an active facility.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pilgrimAlias: reqStr(),
    checkInTime: reqTs(),
    checkOutTime: reqTs(),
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
  description: "Confirms a hospitality arrangement for a pilgrim stay.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    arrangementType: reqStr(),
    confirmedAt: reqTs(),
    costYen: reqDbl(),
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
  description: "Reconciles an external self-book handoff into the commons lodging record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    externalSource: reqStr(),
    handoffReceivedAt: reqTs(),
    reconciledAt: reqTs(),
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
  description: "Publishes a governed social post record associated with a facility or arrangement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    postContent: reqStr(),
    publishedAt: reqTs(),
    postActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
