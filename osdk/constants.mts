export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-8299" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-829-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamibpotaskmatching" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic8299" as const;
export const ONTOLOGY_DISPLAY_NAME = "Governed Virtual-Assistant & BPO Task-Matching Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.4 8299 — a virtual-assistant / BPO task-matching service that dispatches work requests to a pool of certified human operators under a RoutingGovernor policy layer." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-bpo-task-matching-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WorkRequest": "requestId",
  "OperatorProfile": "operatorId",
  "RoutingGovernorPolicy": "policyId",
  "TaskAssignment": "assignmentId",
  "AuditLedgerEntry": "ledgerEntryId",
  "OperatorScreeningResult": "screeningId"
} as const;
export const ACTION_BINDINGS = {
  "dispatch-task-to-operator": {
    "objectType": "TaskAssignment",
    "primaryKey": "assignmentId"
  },
  "update-operator-capacity": {
    "objectType": "OperatorProfile",
    "primaryKey": "operatorId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "initiate-operator-screening": {
    "objectType": "OperatorScreeningResult",
    "primaryKey": "screeningId"
  },
  "revoke-task-assignment": {
    "objectType": "TaskAssignment",
    "primaryKey": "assignmentId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
