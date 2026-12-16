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

export const objLegalTemplate = defineObject({
  apiName: "LegalTemplate",
  displayName: "Legal Template",
  pluralDisplayName: "Legal Templates",
  description: "A content-addressed legal document template (contract, agreement, or covenant) composed of reusable clauses, each bound to the actual public statute it rests on.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    templateTitle: str(),
    contentAddressCid: str(),
    licenseIdentifier: str(),
    maturityLevel: str(),
    isPublishable: bool(),
    lastModifiedAt: ts(),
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

export const objClause = defineObject({
  apiName: "Clause",
  displayName: "Clause",
  pluralDisplayName: "Clauses",
  description: "A reusable legal clause decomposed from a template, bound to the actual public statute it rests on.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    clauseText: str(),
    clauseCategory: str(),
    statuteCitationDigest: str(),
    isReusable: bool(),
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

export const objStatuteCitation = defineObject({
  apiName: "StatuteCitation",
  displayName: "Statute Citation",
  pluralDisplayName: "Statute Citations",
  description: "A reference to an actual public statute that a clause is bound to, enabling statute-reach verification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    statuteIdentifier: str(),
    jurisdictionCode: str(),
    statuteTextDigest: str(),
    isReachVerified: bool(),
    lastVerifiedAt: ts(),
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

export const objEsignEnvelope = defineObject({
  apiName: "EsignEnvelope",
  displayName: "E-Sign Envelope",
  pluralDisplayName: "E-Sign Envelopes",
  description: "An electronic signature envelope that wraps a legal template for execution, tracking signature lifecycle from initiation to completion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    envelopeId: str(),
    templateCid: str(),
    isCompleted: bool(),
    initiatedAt: ts(),
    completedAt: ts(),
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

export const objMaturityRecord = defineObject({
  apiName: "MaturityRecord",
  displayName: "Maturity Record",
  pluralDisplayName: "Maturity Records",
  description: "A maturity assessment record tracking the governance level (R0–R3) of a legal template or clause within the commons.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    currentLevel: str(),
    targetLevel: str(),
    coverageScore: dbl(),
    isAdmitted: bool(),
    assessedAt: ts(),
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

export const objPublicationSnapshot = defineObject({
  apiName: "PublicationSnapshot",
  displayName: "Publication Snapshot",
  pluralDisplayName: "Publication Snapshots",
  description: "A content-addressed snapshot of the commons state at a given point in time, enabling reproducible publication and rollback.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    snapshotCid: str(),
    templateCount: int(),
    clauseCount: int(),
    statuteCitationCount: int(),
    isPublished: bool(),
    snapshottedAt: ts(),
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

export const linkTemplateContainsClause = defineLink({
  apiName: "templateContainsClause",
  one: {
    object: objLegalTemplate,
    metadata: {
      apiName: "clauses",
      displayName: "clauses",
      pluralDisplayName: "clauses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClause,
    metadata: {
      apiName: "parentTemplate",
      displayName: "parentTemplate",
      pluralDisplayName: "parentTemplate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkClauseBoundToStatute = defineLink({
  apiName: "clauseBoundToStatute",
  one: {
    object: objClause,
    metadata: {
      apiName: "statuteCitations",
      displayName: "statuteCitations",
      pluralDisplayName: "statuteCitations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteCitation,
    metadata: {
      apiName: "boundClause",
      displayName: "boundClause",
      pluralDisplayName: "boundClause",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEsignEnvelopeWrapsTemplate = defineLink({
  apiName: "esignEnvelopeWrapsTemplate",
  one: {
    object: objEsignEnvelope,
    metadata: {
      apiName: "wrappedTemplates",
      displayName: "wrappedTemplates",
      pluralDisplayName: "wrappedTemplates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalTemplate,
    metadata: {
      apiName: "envelope",
      displayName: "envelope",
      pluralDisplayName: "envelope",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMaturityRecordAssessesTemplate = defineLink({
  apiName: "maturityRecordAssessesTemplate",
  one: {
    object: objMaturityRecord,
    metadata: {
      apiName: "assessedTemplates",
      displayName: "assessedTemplates",
      pluralDisplayName: "assessedTemplates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalTemplate,
    metadata: {
      apiName: "maturityRecord",
      displayName: "maturityRecord",
      pluralDisplayName: "maturityRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPublicationSnapshotCapturesTemplate = defineLink({
  apiName: "publicationSnapshotCapturesTemplate",
  one: {
    object: objPublicationSnapshot,
    metadata: {
      apiName: "capturedTemplates",
      displayName: "capturedTemplates",
      pluralDisplayName: "capturedTemplates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalTemplate,
    metadata: {
      apiName: "snapshot",
      displayName: "snapshot",
      pluralDisplayName: "snapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "hinagataLegalTemplateCommonsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "hinagataLegalTemplateCommonsGovernedRecords",
      displayName: "hinagataLegalTemplateCommonsGovernedRecords",
      pluralDisplayName: "hinagataLegalTemplateCommonsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalTemplate,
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
  apiName: "hinagataLegalTemplateCommonsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "hinagataLegalTemplateCommonsDomainItems",
      displayName: "hinagataLegalTemplateCommonsDomainItems",
      pluralDisplayName: "hinagataLegalTemplateCommonsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalTemplate,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionBindClauseToStatute = defineCreateObjectAction({
  objectType: objClause,
  apiName: "bind-clause-to-statute",
  displayName: "Bind Clause to Statute",
  description: "Binds a clause to a specific statute citation, computing and storing the statuteCitationDigest to ensure traceability between the clause and the actual public statute it rests on.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    clauseText: reqStr(),
    clauseCategory: reqStr(),
    statuteCitationDigest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyStatuteCitation = defineCreateObjectAction({
  objectType: objStatuteCitation,
  apiName: "verify-statute-citation",
  displayName: "Verify Statute Citation",
  description: "Runs statute-reach verification against the current public statute text, updating isReachVerified and lastVerifiedAt to confirm the citation remains current.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    statuteIdentifier: reqStr(),
    jurisdictionCode: reqStr(),
    statuteTextDigest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateEsignEnvelope = defineCreateObjectAction({
  objectType: objEsignEnvelope,
  apiName: "initiate-esign-envelope",
  displayName: "Initiate E-Sign Envelope",
  description: "Creates a new electronic signature envelope for a legal template, setting executionMode and egressPermitted according to the governed execution policy and Green-Cross ADR-260813010",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    envelopeId: reqStr(),
    templateCid: reqStr(),
    isCompleted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishTemplateToCommons = defineCreateObjectAction({
  objectType: objLegalTemplate,
  apiName: "publish-template-to-commons",
  displayName: "Publish Template to Commons",
  description: "Content-addresses the template body to a kotoba IPFS CIDv1 and marks the template as publishable, making it available in the fair, openly-licensed legal template commons.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    templateTitle: reqStr(),
    contentAddressCid: reqStr(),
    licenseIdentifier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSnapshotCommonsState = defineCreateObjectAction({
  objectType: objPublicationSnapshot,
  apiName: "snapshot-commons-state",
  displayName: "Snapshot Commons State",
  description: "Takes a content-addressed snapshot of the full commons state including all templates, clauses, and statute citations, producing a reproducible publication artifact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    snapshotCid: reqStr(),
    templateCount: reqInt(),
    clauseCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssessMaturityLevel = defineCreateObjectAction({
  objectType: objMaturityRecord,
  apiName: "assess-maturity-level",
  displayName: "Assess Maturity Level",
  description: "Evaluates a legal template against maturity criteria (R0–R3), computing the coverageScore and updating currentLevel, targetLevel, and isAdmitted accordingly.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    currentLevel: reqStr(),
    targetLevel: reqStr(),
    coverageScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
