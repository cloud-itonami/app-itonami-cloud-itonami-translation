import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createTranslationOrder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    keyCount: {
      displayName: 'KeyCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    qualityThreshold: {
      displayName: 'QualityThreshold';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    sourceLocale: {
      displayName: 'SourceLocale';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetLocales: {
      displayName: 'TargetLocales';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new translation order specifying source locale, target locales, key count, and quality threshold. Triggers phase 0 planning.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly keyCount: ActionParam.PrimitiveType<'integer'>;

    readonly qualityThreshold?: ActionParam.PrimitiveType<'double'> | null;

    readonly sourceLocale: ActionParam.PrimitiveType<'string'>;

    readonly targetLocales: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new translation order specifying source locale, target locales, key count, and quality threshold. Triggers phase 0 planning.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createTranslationOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createTranslationOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new translation order specifying source locale, target locales, key count, and quality threshold. Triggers phase 0 planning.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} keyCount
 * @param {ActionParam.PrimitiveType<"double">} [qualityThreshold]
 * @param {ActionParam.PrimitiveType<"string">} sourceLocale
 * @param {ActionParam.PrimitiveType<"string">} targetLocales
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createTranslationOrder extends ActionDefinition<createTranslationOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createTranslationOrder';
    description: 'Creates a new translation order specifying source locale, target locales, key count, and quality threshold. Triggers phase 0 planning.';
    displayName: 'Create Translation Order';
    modifiedEntities: {
      TranslationOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: createTranslationOrder.ParamsDefinition;
    rid: 'ri.action.create-translation-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-translation-order';

    signatures: createTranslationOrder.Signatures;
  };
  apiName: 'createTranslationOrder';
  type: 'action';
  unsanitizedApiName: 'create-translation-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const createTranslationOrder: createTranslationOrder = {
  apiName: 'createTranslationOrder',
  type: 'action',
  unsanitizedApiName: 'create-translation-order',
  osdkMetadata: $osdkMetadata,
};
