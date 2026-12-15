export const REPO_FULL_NAME = "cloud-itonami/app-itonami-actor-hinagata" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-actor-hinagata-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hinagatalegaltemplatecommons" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiActorHinagata" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hinagata Legal Template Commons" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for a fair, openly-licensed legal-document-template commons where reusable clauses are bound to actual public statutes and published content-addressed for electronic execution." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/hinagata-legal-template-commons-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LegalTemplate": "templateId",
  "Clause": "clauseId",
  "StatuteCitation": "citationId",
  "EsignEnvelope": "envelopeId",
  "PublicationSnapshot": "snapshotId",
  "MaturityRecord": "maturityRecordId"
} as const;
export const ACTION_BINDINGS = {
  "publish-template-to-commons": {
    "objectType": "LegalTemplate",
    "primaryKey": "templateId"
  },
  "bind-clause-to-statute": {
    "objectType": "Clause",
    "primaryKey": "clauseId"
  },
  "initiate-esign-envelope": {
    "objectType": "EsignEnvelope",
    "primaryKey": "envelopeId"
  },
  "snapshot-commons-state": {
    "objectType": "PublicationSnapshot",
    "primaryKey": "snapshotId"
  },
  "assess-maturity-level": {
    "objectType": "MaturityRecord",
    "primaryKey": "maturityRecordId"
  },
  "verify-statute-citation": {
    "objectType": "StatuteCitation",
    "primaryKey": "citationId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
