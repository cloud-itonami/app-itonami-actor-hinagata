export const REPO_FULL_NAME = "cloud-itonami/app-itonami-actor-hinagata" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-actor-hinagata-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hinagatalegaltemplatecommons" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiActorHinagata" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hinagata Legal Template Commons" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for a fair, openly-licensed legal-document template commons where reusable clauses are bound to actual public statutes and published content-addressed for electronic execution." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "hinagataLegalTemplateCommonsToRepositoryAnchor",
    "fromObject": "LegalTemplate",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "hinagataLegalTemplateCommonsToCanonicalParent",
    "fromObject": "LegalTemplate",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/hinagata-legal-template-commons-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LegalTemplate": "entityId",
  "Clause": "entityId",
  "StatuteCitation": "entityId",
  "EsignEnvelope": "entityId",
  "MaturityRecord": "entityId",
  "PublicationSnapshot": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "bind-clause-to-statute": {
    "objectType": "Clause",
    "primaryKey": "entityId"
  },
  "verify-statute-citation": {
    "objectType": "StatuteCitation",
    "primaryKey": "entityId"
  },
  "initiate-esign-envelope": {
    "objectType": "EsignEnvelope",
    "primaryKey": "entityId"
  },
  "publish-template-to-commons": {
    "objectType": "LegalTemplate",
    "primaryKey": "entityId"
  },
  "snapshot-commons-state": {
    "objectType": "PublicationSnapshot",
    "primaryKey": "entityId"
  },
  "assess-maturity-level": {
    "objectType": "MaturityRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
