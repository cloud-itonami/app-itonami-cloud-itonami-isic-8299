import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objWorkRequest = defineObject({
  apiName: "WorkRequest",
  displayName: "Work Request",
  pluralDisplayName: "Work Requests",
  description: "An incoming task or job request submitted by a business entity for dispatch to the operator pool.",
  primaryKeyPropertyApiName: "requestId",
  titlePropertyApiName: "requestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    requestId: str(),
    title: str(),
    category: str(),
    piiScope: str(),
    priority: int(),
    submittedAt: ts(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorProfile = defineObject({
  apiName: "OperatorProfile",
  displayName: "Operator Profile",
  pluralDisplayName: "Operator Profiles",
  description: "A contracted human operator eligible to receive dispatched tasks, with certification and capacity metadata.",
  primaryKeyPropertyApiName: "operatorId",
  titlePropertyApiName: "operatorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operatorId: str(),
    displayName: str(),
    certificationTier: str(),
    weeklyCapacityHours: int(),
    currentLoadHours: int(),
    sanctionsScreeningPassed: bool(),
    screeningCompletedAt: ts(),
    requestId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRoutingGovernorPolicy = defineObject({
  apiName: "RoutingGovernorPolicy",
  displayName: "Routing Governor Policy",
  pluralDisplayName: "Routing Governor Policys",
  description: "The policy artifact that gates task assignment decisions through clearance, capacity, certification, scope, and sanctions checks.",
  primaryKeyPropertyApiName: "policyId",
  titlePropertyApiName: "policyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    policyId: str(),
    policyVersion: str(),
    clearanceTierGateEnabled: bool(),
    capacityGateEnabled: bool(),
    certificationClaimGateEnabled: bool(),
    scopeGateEnabled: bool(),
    sanctionsScreeningGateEnabled: bool(),
    assignmentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaskAssignment = defineObject({
  apiName: "TaskAssignment",
  displayName: "Task Assignment",
  pluralDisplayName: "Task Assignments",
  description: "A record linking a specific work request to a specific operator, produced by the RoutingGovernor after all policy gates pass.",
  primaryKeyPropertyApiName: "assignmentId",
  titlePropertyApiName: "assignmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assignmentId: str(),
    assignedAt: ts(),
    gatesPassed: int(),
    gatesFailed: int(),
    llmAdvisorConfidence: dbl(),
    governorApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only immutable record of a governance decision, gate evaluation, or state transition in the routing pipeline.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    event: str(),
    actorId: str(),
    occurredAt: ts(),
    immutable: bool(),
    assignmentId: str(),
    policyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorScreeningResult = defineObject({
  apiName: "OperatorScreeningResult",
  displayName: "Operator Screening Result",
  pluralDisplayName: "Operator Screening Results",
  description: "The outcome of an operator screening pass, potentially sourced from cloud-itonami-isic-8291.",
  primaryKeyPropertyApiName: "screeningId",
  titlePropertyApiName: "screeningId",
  implementsInterfaces: interfaceMapping,
  properties: {
    screeningId: str(),
    screeningDate: ts(),
    overallResult: str(),
    riskScore: dbl(),
    identityVerified: bool(),
    operatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRequestAssignedToOperator = defineLink({
  apiName: "requestAssignedToOperator",
  one: {
    object: objWorkRequest,
    metadata: {
      apiName: "operatorAssignments",
      displayName: "operatorAssignments",
      pluralDisplayName: "operatorAssignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorProfile,
    metadata: {
      apiName: "assignedRequests",
      displayName: "assignedRequests",
      pluralDisplayName: "assignedRequests",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "requestId",
});

export const linkAssignmentGovernedByPolicy = defineLink({
  apiName: "assignmentGovernedByPolicy",
  one: {
    object: objTaskAssignment,
    metadata: {
      apiName: "governedAssignments",
      displayName: "governedAssignments",
      pluralDisplayName: "governedAssignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRoutingGovernorPolicy,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "assignmentId",
});

export const linkAssignmentRecordedInLedger = defineLink({
  apiName: "assignmentRecordedInLedger",
  one: {
    object: objTaskAssignment,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "sourceAssignment",
      displayName: "sourceAssignment",
      pluralDisplayName: "sourceAssignment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "assignmentId",
});

export const linkOperatorScreenedViaResult = defineLink({
  apiName: "operatorScreenedViaResult",
  one: {
    object: objOperatorProfile,
    metadata: {
      apiName: "screeningResults",
      displayName: "screeningResults",
      pluralDisplayName: "screeningResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorScreeningResult,
    metadata: {
      apiName: "screenedOperator",
      displayName: "screenedOperator",
      pluralDisplayName: "screenedOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operatorId",
});

export const linkPolicyAuditedInLedger = defineLink({
  apiName: "policyAuditedInLedger",
  one: {
    object: objRoutingGovernorPolicy,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "auditedPolicy",
      displayName: "auditedPolicy",
      pluralDisplayName: "auditedPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "policyId",
});

export const actionDispatchTaskToOperator = defineCreateObjectAction({
  objectType: objTaskAssignment,
  apiName: "dispatch-task-to-operator",
  displayName: "Dispatch Task to Operator",
  description: "Creates a new TaskAssignment by evaluating all RoutingGovernor policy gates (clearance, capacity, certification, scope, sanctions) and assigning the WorkRequest to an eligible Oper",
  status: "active",
  parameterConfiguration: {
    assignmentId: reqStr(),
    assignedAt: reqTs(),
    gatesPassed: reqInt(),
    gatesFailed: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateOperatorCapacity = defineCreateObjectAction({
  objectType: objOperatorProfile,
  apiName: "update-operator-capacity",
  displayName: "Update Operator Capacity",
  description: "Adjusts the currentLoadHours on an OperatorProfile to reflect newly accepted or released work, enforcing the weeklyCapacityHours ceiling.",
  status: "active",
  parameterConfiguration: {
    operatorId: reqStr(),
    displayName: reqStr(),
    certificationTier: reqStr(),
    weeklyCapacityHours: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Ledger Entry",
  description: "Appends an immutable entry to the AuditLedger capturing a governance decision, gate evaluation, or state transition.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    event: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateOperatorScreening = defineCreateObjectAction({
  objectType: objOperatorScreeningResult,
  apiName: "initiate-operator-screening",
  displayName: "Initiate Operator Screening",
  description: "Triggers a screening pass for an OperatorProfile, producing a new OperatorScreeningResult with identity verification, risk scoring, and sanctions check.",
  status: "active",
  parameterConfiguration: {
    screeningId: reqStr(),
    screeningDate: reqTs(),
    overallResult: reqStr(),
    riskScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeTaskAssignment = defineCreateObjectAction({
  objectType: objTaskAssignment,
  apiName: "revoke-task-assignment",
  displayName: "Revoke Task Assignment",
  description: "Revokes an active TaskAssignment, returning the WorkRequest to pending status and releasing the operator's capacity commitment.",
  status: "active",
  parameterConfiguration: {
    assignmentId: reqStr(),
    assignedAt: reqTs(),
    gatesPassed: reqInt(),
    gatesFailed: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
