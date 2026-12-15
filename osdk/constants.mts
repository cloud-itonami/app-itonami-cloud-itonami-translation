export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-translation" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-translat-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.translationprocurementexchange" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiTranslation" as const;
export const ONTOLOGY_DISPLAY_NAME = "Translation Procurement & Quality Exchange" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a buyer-side translation actor that procures inference from x402 sellers, governs quality across locales, and maintains an append-only D1 ledger of every translation operation." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/translation-procurement-exchange-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TranslationOrder": "entityId",
  "InferenceProcurement": "entityId",
  "TranslationPhase": "entityId",
  "QualityAssurance": "entityId",
  "TranslationLedgerEntry": "entityId",
  "TranslationPublish": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-translation-order": {
    "objectType": "TranslationOrder",
    "primaryKey": "entityId"
  },
  "procure-inference-backend": {
    "objectType": "InferenceProcurement",
    "primaryKey": "entityId"
  },
  "advance-translation-phase": {
    "objectType": "TranslationPhase",
    "primaryKey": "entityId"
  },
  "run-quality-assurance": {
    "objectType": "QualityAssurance",
    "primaryKey": "entityId"
  },
  "publish-translation-locale": {
    "objectType": "TranslationPublish",
    "primaryKey": "entityId"
  },
  "append-ledger-entry": {
    "objectType": "TranslationLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
