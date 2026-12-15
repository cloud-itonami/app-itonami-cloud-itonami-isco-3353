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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3353 under ADR-2608130100 and ADR-0093.",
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

export const objBenefitsApplicationRecord = defineObject({
  apiName: "BenefitsApplicationRecord",
  displayName: "Benefits Application Record",
  pluralDisplayName: "Benefits Application Records",
  description: "A documentation record for a social-benefits application, tracking intake status and logistics coordination only. No approval or denial state exists on this object.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    applicantReference: str(),
    intakeTimestamp: ts(),
    documentCount: int(),
    logisticsStatus: str(),
    isFlaggedForFollowUp: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCaseworkerAppointment = defineObject({
  apiName: "CaseworkerAppointment",
  displayName: "Caseworker Appointment",
  pluralDisplayName: "Caseworker Appointments",
  description: "A scheduled appointment between a caseworker and an applicant for documentation review or logistics coordination.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scheduledTime: ts(),
    caseworkerId: str(),
    appointmentType: str(),
    isConfirmed: bool(),
    durationMinutes: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOfficeSupplyOrder = defineObject({
  apiName: "OfficeSupplyOrder",
  displayName: "Office Supply Order",
  pluralDisplayName: "Office Supply Orders",
  description: "A supply-order record for office materials needed to support casework operations and documentation processing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderDate: ts(),
    itemDescription: str(),
    quantity: int(),
    estimatedCost: dbl(),
    isFulfilled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicyGate = defineObject({
  apiName: "GovernorPolicyGate",
  displayName: "Governor Policy Gate",
  pluralDisplayName: "Governor Policy Gates",
  description: "A policy gate controlled by the social-benefits governor that enforces structural absence of benefit-decision operations. Gates are immutable once activated.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateName: str(),
    isActive: bool(),
    activatedAt: ts(),
    violationCount: int(),
    enforcementLevel: str(),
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
  description: "An immutable, append-only audit entry recording logistics-coordination actions taken by the documentation robot. No benefit-decision entries can exist.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionTimestamp: ts(),
    actorIdentity: str(),
    actionDescription: str(),
    governorGateRef: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDocumentIntakeBatch = defineObject({
  apiName: "DocumentIntakeBatch",
  displayName: "Document Intake Batch",
  pluralDisplayName: "Document Intake Batchs",
  description: "A batch of incoming application documents processed through the intake pipeline for routing and logistics coordination.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchTimestamp: ts(),
    documentCount: int(),
    processingStatus: str(),
    routingErrors: int(),
    isBatchComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkApplicationHasAppointment = defineLink({
  apiName: "applicationHasAppointment",
  one: {
    object: objBenefitsApplicationRecord,
    metadata: {
      apiName: "appointments",
      displayName: "appointments",
      pluralDisplayName: "appointments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCaseworkerAppointment,
    metadata: {
      apiName: "application",
      displayName: "application",
      pluralDisplayName: "application",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIntakeBatchContainsApplication = defineLink({
  apiName: "intakeBatchContainsApplication",
  one: {
    object: objDocumentIntakeBatch,
    metadata: {
      apiName: "applications",
      displayName: "applications",
      pluralDisplayName: "applications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBenefitsApplicationRecord,
    metadata: {
      apiName: "intakeBatch",
      displayName: "intakeBatch",
      pluralDisplayName: "intakeBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditEntryReferencesGate = defineLink({
  apiName: "auditEntryReferencesGate",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "gates",
      displayName: "gates",
      pluralDisplayName: "gates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorPolicyGate,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAppointmentRequiresSupply = defineLink({
  apiName: "appointmentRequiresSupply",
  one: {
    object: objCaseworkerAppointment,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOfficeSupplyOrder,
    metadata: {
      apiName: "appointment",
      displayName: "appointment",
      pluralDisplayName: "appointment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorGateMonitorsBatch = defineLink({
  apiName: "governorGateMonitorsBatch",
  one: {
    object: objGovernorPolicyGate,
    metadata: {
      apiName: "monitoredBatches",
      displayName: "monitoredBatches",
      pluralDisplayName: "monitoredBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDocumentIntakeBatch,
    metadata: {
      apiName: "governorGate",
      displayName: "governorGate",
      pluralDisplayName: "governorGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterApplicationRecord = defineCreateObjectAction({
  objectType: objBenefitsApplicationRecord,
  apiName: "register-application-record",
  displayName: "Register Application Record",
  description: "Creates a new benefits application record for documentation and logistics coordination. Does not evaluate eligibility or make any benefit decision.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    applicantReference: reqStr(),
    intakeTimestamp: reqTs(),
    documentCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleCaseworkerAppointment = defineCreateObjectAction({
  objectType: objCaseworkerAppointment,
  apiName: "schedule-caseworker-appointment",
  displayName: "Schedule Caseworker Appointment",
  description: "Schedules a new caseworker appointment for documentation review or logistics coordination purposes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scheduledTime: reqTs(),
    caseworkerId: reqStr(),
    appointmentType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceOfficeSupplyOrder = defineCreateObjectAction({
  objectType: objOfficeSupplyOrder,
  apiName: "place-office-supply-order",
  displayName: "Place Office Supply Order",
  description: "Creates a new office supply order to support documentation processing and casework operations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderDate: reqTs(),
    itemDescription: reqStr(),
    quantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateGovernorPolicyGate = defineCreateObjectAction({
  objectType: objGovernorPolicyGate,
  apiName: "activate-governor-policy-gate",
  displayName: "Activate Governor Policy Gate",
  description: "Activates a governor policy gate to enforce structural absence of benefit-decision operations. Once activated, the gate cannot be deactivated.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateName: reqStr(),
    isActive: reqBool(),
    activatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends a new immutable entry to the audit ledger recording a logistics-coordination action. Entries are append-only and cannot be modified.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionTimestamp: reqTs(),
    actorIdentity: reqStr(),
    actionDescription: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProcessDocumentIntakeBatch = defineCreateObjectAction({
  objectType: objDocumentIntakeBatch,
  apiName: "process-document-intake-batch",
  displayName: "Process Document Intake Batch",
  description: "Initiates processing of a document intake batch, routing documents to appropriate application records for logistics coordination.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchTimestamp: reqTs(),
    documentCount: reqInt(),
    processingStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
