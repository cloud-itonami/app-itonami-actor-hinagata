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
  description: "Common governed interface for cloud-itonami/app-itonami-actor-hinagata under ADR-2608130100 and ADR-0093.",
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

export const objLegalTemplate = defineObject({
  apiName: "LegalTemplate",
  displayName: "Legal Template",
  pluralDisplayName: "Legal Templates",
  description: "A content-addressed legal document template (contract, agreement, or covenant) published to the commons for reuse and adaptation.",
  primaryKeyPropertyApiName: "templateId",
  titlePropertyApiName: "templateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    templateId: str(),
    templateName: str(),
    templateBody: str(),
    contentAddressCid: str(),
    licenseType: str(),
    maturityLevel: str(),
    publishedAt: ts(),
    envelopeId: str(),
    snapshotId: str(),
    maturityRecordId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClause = defineObject({
  apiName: "Clause",
  displayName: "Reusable Clause",
  pluralDisplayName: "Reusable Clauses",
  description: "A decomposed, reusable legal clause extracted from a template and bound to the actual public statute it rests on.",
  primaryKeyPropertyApiName: "clauseId",
  titlePropertyApiName: "clauseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    clauseId: str(),
    clauseText: str(),
    clauseCategory: str(),
    statuteCitationKey: str(),
    coverageScore: dbl(),
    isReusable: bool(),
    templateId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteCitation = defineObject({
  apiName: "StatuteCitation",
  displayName: "Statute Citation",
  pluralDisplayName: "Statute Citations",
  description: "A reference to an actual public statute that a clause is bound to, enabling legal provenance tracking.",
  primaryKeyPropertyApiName: "citationId",
  titlePropertyApiName: "citationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    citationId: str(),
    statuteName: str(),
    jurisdictionCode: str(),
    statuteUrl: str(),
    effectiveDate: ts(),
    isVerified: bool(),
    clauseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEsignEnvelope = defineObject({
  apiName: "EsignEnvelope",
  displayName: "E-Signature Envelope",
  pluralDisplayName: "E-Signature Envelopes",
  description: "An electronic signature envelope that wraps a template for execution, tracking the signing lifecycle.",
  primaryKeyPropertyApiName: "envelopeId",
  titlePropertyApiName: "envelopeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    envelopeId: str(),
    templateRef: str(),
    signerIdentity: str(),
    signatureStatus: str(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicationSnapshot = defineObject({
  apiName: "PublicationSnapshot",
  displayName: "Publication Snapshot",
  pluralDisplayName: "Publication Snapshots",
  description: "A content-addressed snapshot of the template commons at a point in time, enabling reproducible fetch and verification.",
  primaryKeyPropertyApiName: "snapshotId",
  titlePropertyApiName: "snapshotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    snapshotId: str(),
    snapshotCid: str(),
    templateCount: int(),
    snapshotTimestamp: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaturityRecord = defineObject({
  apiName: "MaturityRecord",
  displayName: "Maturity Record",
  pluralDisplayName: "Maturity Records",
  description: "A governance record tracking the maturity level and ADR status of a template or the commons as a whole.",
  primaryKeyPropertyApiName: "maturityRecordId",
  titlePropertyApiName: "maturityRecordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    maturityRecordId: str(),
    adrIdentifier: str(),
    currentLevel: str(),
    targetLevel: str(),
    assessedAt: ts(),
    isPromotable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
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
  manyForeignKeyProperty: "templateId",
});

export const linkClauseBindsStatute = defineLink({
  apiName: "clauseBindsStatute",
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
  manyForeignKeyProperty: "clauseId",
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
  manyForeignKeyProperty: "envelopeId",
});

export const linkSnapshotIncludesTemplate = defineLink({
  apiName: "snapshotIncludesTemplate",
  one: {
    object: objPublicationSnapshot,
    metadata: {
      apiName: "includedTemplates",
      displayName: "includedTemplates",
      pluralDisplayName: "includedTemplates",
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
  manyForeignKeyProperty: "snapshotId",
});

export const linkMaturityRecordGovernsTemplate = defineLink({
  apiName: "maturityRecordGovernsTemplate",
  one: {
    object: objMaturityRecord,
    metadata: {
      apiName: "governedTemplates",
      displayName: "governedTemplates",
      pluralDisplayName: "governedTemplates",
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
  manyForeignKeyProperty: "maturityRecordId",
});

export const actionPublishTemplateToCommons = defineCreateObjectAction({
  objectType: objLegalTemplate,
  apiName: "publish-template-to-commons",
  displayName: "Publish Template to Commons",
  description: "Content-addresses the template body to a kotoba IPFS CIDv1 and marks the template as published to the commons.",
  status: "active",
  parameterConfiguration: {
    templateId: reqStr(),
    templateName: reqStr(),
    templateBody: reqStr(),
    contentAddressCid: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionBindClauseToStatute = defineCreateObjectAction({
  objectType: objClause,
  apiName: "bind-clause-to-statute",
  displayName: "Bind Clause to Statute",
  description: "Establishes the legal provenance link between a reusable clause and the actual public statute it rests on.",
  status: "active",
  parameterConfiguration: {
    clauseId: reqStr(),
    clauseText: reqStr(),
    clauseCategory: reqStr(),
    statuteCitationKey: reqStr(),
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
  displayName: "Initiate E-Signature Envelope",
  description: "Creates a new electronic signature envelope wrapping a template for execution by identified signers.",
  status: "active",
  parameterConfiguration: {
    envelopeId: reqStr(),
    templateRef: reqStr(),
    signerIdentity: reqStr(),
    signatureStatus: reqStr(),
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
  description: "Takes a content-addressed snapshot of the current template commons for reproducible fetch and verification.",
  status: "active",
  parameterConfiguration: {
    snapshotId: reqStr(),
    snapshotCid: reqStr(),
    templateCount: reqInt(),
    snapshotTimestamp: reqTs(),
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
  description: "Evaluates and records the current maturity level of a template or commons artifact against ADR criteria.",
  status: "active",
  parameterConfiguration: {
    maturityRecordId: reqStr(),
    adrIdentifier: reqStr(),
    currentLevel: reqStr(),
    targetLevel: reqStr(),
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
  description: "Verifies a statute citation against the authoritative public source and marks it as verified.",
  status: "active",
  parameterConfiguration: {
    citationId: reqStr(),
    statuteName: reqStr(),
    jurisdictionCode: reqStr(),
    statuteUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
