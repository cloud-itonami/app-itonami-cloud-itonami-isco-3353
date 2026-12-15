export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3353" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-335-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.socialbenefitsdocumentationlogistics" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3353" as const;
export const ONTOLOGY_DISPLAY_NAME = "Government Social Benefits Documentation & Logistics-Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "An ISCO-08 3353 domain ontology modelling a governor-gated documentation and logistics-coordination practice that structurally never approves, denies, or terminates a benefit." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/social-benefits-documentation-logistics-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BenefitsApplicationRecord": "entityId",
  "CaseworkerAppointment": "entityId",
  "OfficeSupplyOrder": "entityId",
  "GovernorPolicyGate": "entityId",
  "AuditLedgerEntry": "entityId",
  "DocumentIntakeBatch": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-application-record": {
    "objectType": "BenefitsApplicationRecord",
    "primaryKey": "entityId"
  },
  "schedule-caseworker-appointment": {
    "objectType": "CaseworkerAppointment",
    "primaryKey": "entityId"
  },
  "place-office-supply-order": {
    "objectType": "OfficeSupplyOrder",
    "primaryKey": "entityId"
  },
  "activate-governor-policy-gate": {
    "objectType": "GovernorPolicyGate",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "process-document-intake-batch": {
    "objectType": "DocumentIntakeBatch",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
