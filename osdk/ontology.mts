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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-translation under ADR-2608130100 and ADR-0093.",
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

export const objTranslationOrder = defineObject({
  apiName: "TranslationOrder",
  displayName: "Translation Order",
  pluralDisplayName: "Translation Orders",
  description: "A buyer-side order requesting translation of a product's UI into one or more target locales, specifying scope, source locale, and quality thresholds.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceLocale: str(),
    targetLocales: str(),
    keyCount: int(),
    qualityThreshold: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInferenceProcurement = defineObject({
  apiName: "InferenceProcurement",
  displayName: "Inference Procurement",
  pluralDisplayName: "Inference Procurements",
  description: "A procurement record representing the purchase of inference capacity from an x402 catalog seller, including cost, backend endpoint, and payment settlement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sellerEndpoint: str(),
    backendUrl: str(),
    costMicrodollars: int(),
    isFreeBackend: bool(),
    settledAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTranslationPhase = defineObject({
  apiName: "TranslationPhase",
  displayName: "Translation Phase",
  pluralDisplayName: "Translation Phases",
  description: "A discrete phase in the translation pipeline lifecycle (plan, procure, translate, QA, publish), tracking state transitions and timing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseNumber: int(),
    phaseName: str(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityAssurance = defineObject({
  apiName: "QualityAssurance",
  displayName: "Quality Assurance Record",
  pluralDisplayName: "Quality Assurance Records",
  description: "A QA evaluation of translated output for a specific locale, capturing pass rate, RTL direction checks, edge-space integrity, and flagged defects.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    locale: str(),
    passRate: dbl(),
    rtlViolationCount: int(),
    edgeSpaceDefectCount: int(),
    evaluatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTranslationLedgerEntry = defineObject({
  apiName: "TranslationLedgerEntry",
  displayName: "Ledger Entry",
  pluralDisplayName: "Ledger Entrys",
  description: "An append-only D1 ledger entry recording a single immutable event in the translation pipeline audit trail.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    payloadHash: str(),
    recordedAt: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTranslationPublish = defineObject({
  apiName: "TranslationPublish",
  displayName: "Translation Publish",
  pluralDisplayName: "Translation Publishs",
  description: "A publish record representing the final delivery of translated content to a target locale, gated by QA pass and ledger integrity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    locale: str(),
    keyCountDelivered: int(),
    keyCountExpected: int(),
    publishedAt: ts(),
    isGated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOrderHasProcurement = defineLink({
  apiName: "orderHasProcurement",
  one: {
    object: objTranslationOrder,
    metadata: {
      apiName: "procurements",
      displayName: "procurements",
      pluralDisplayName: "procurements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInferenceProcurement,
    metadata: {
      apiName: "order",
      displayName: "order",
      pluralDisplayName: "order",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderHasPhases = defineLink({
  apiName: "orderHasPhases",
  one: {
    object: objTranslationOrder,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTranslationPhase,
    metadata: {
      apiName: "order",
      displayName: "order",
      pluralDisplayName: "order",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseHasQualityAssurance = defineLink({
  apiName: "phaseHasQualityAssurance",
  one: {
    object: objTranslationPhase,
    metadata: {
      apiName: "qualityAssurances",
      displayName: "qualityAssurances",
      pluralDisplayName: "qualityAssurances",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualityAssurance,
    metadata: {
      apiName: "phase",
      displayName: "phase",
      pluralDisplayName: "phase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkQualityAssuranceGatesPublish = defineLink({
  apiName: "qualityAssuranceGatesPublish",
  one: {
    object: objQualityAssurance,
    metadata: {
      apiName: "publishes",
      displayName: "publishes",
      pluralDisplayName: "publishes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTranslationPublish,
    metadata: {
      apiName: "qualityAssurance",
      displayName: "qualityAssurance",
      pluralDisplayName: "qualityAssurance",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderHasLedgerEntries = defineLink({
  apiName: "orderHasLedgerEntries",
  one: {
    object: objTranslationOrder,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTranslationLedgerEntry,
    metadata: {
      apiName: "order",
      displayName: "order",
      pluralDisplayName: "order",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreateTranslationOrder = defineCreateObjectAction({
  objectType: objTranslationOrder,
  apiName: "create-translation-order",
  displayName: "Create Translation Order",
  description: "Creates a new translation order specifying source locale, target locales, key count, and quality threshold. Triggers phase 0 planning.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceLocale: reqStr(),
    targetLocales: reqStr(),
    keyCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProcureInferenceBackend = defineCreateObjectAction({
  objectType: objInferenceProcurement,
  apiName: "procure-inference-backend",
  displayName: "Procure Inference Backend",
  description: "Initiates procurement of inference capacity from an x402 catalog seller, checking FREE_BACKENDS to avoid paying for owned infrastructure.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sellerEndpoint: reqStr(),
    backendUrl: reqStr(),
    costMicrodollars: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceTranslationPhase = defineCreateObjectAction({
  objectType: objTranslationPhase,
  apiName: "advance-translation-phase",
  displayName: "Advance Translation Phase",
  description: "Transitions a translation phase from pending to running or completed, enforcing sequential phase ordering and recording timing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseNumber: reqInt(),
    phaseName: reqStr(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunQualityAssurance = defineCreateObjectAction({
  objectType: objQualityAssurance,
  apiName: "run-quality-assurance",
  displayName: "Run Quality Assurance",
  description: "Executes QA evaluation on translated output for a locale, checking RTL direction, edge-space integrity, and key coverage.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    locale: reqStr(),
    passRate: reqDbl(),
    rtlViolationCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishTranslationLocale = defineCreateObjectAction({
  objectType: objTranslationPublish,
  apiName: "publish-translation-locale",
  displayName: "Publish Translation Locale",
  description: "Issues a publish for a target locale, gated by QA pass rate meeting the order's quality threshold and ledger integrity verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    locale: reqStr(),
    keyCountDelivered: reqInt(),
    keyCountExpected: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendLedgerEntry = defineCreateObjectAction({
  objectType: objTranslationLedgerEntry,
  apiName: "append-ledger-entry",
  displayName: "Append Ledger Entry",
  description: "Appends an immutable event to the D1 append-only ledger, computing payload hash and sealing the entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventType: reqStr(),
    payloadHash: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
