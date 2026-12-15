import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishTranslationLocale {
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
    isGated: {
      displayName: 'IsGated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    keyCountDelivered: {
      displayName: 'KeyCountDelivered';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    keyCountExpected: {
      displayName: 'KeyCountExpected';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    locale: {
      displayName: 'Locale';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publishedAt: {
      displayName: 'PublishedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Issues a publish for a target locale, gated by QA pass rate meeting the order's quality threshold and ledger integrity verification.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isGated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly keyCountDelivered: ActionParam.PrimitiveType<'integer'>;

    readonly keyCountExpected: ActionParam.PrimitiveType<'integer'>;

    readonly locale: ActionParam.PrimitiveType<'string'>;

    readonly publishedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issues a publish for a target locale, gated by QA pass rate meeting the order's quality threshold and ledger integrity verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishTranslationLocale.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishTranslationLocale.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issues a publish for a target locale, gated by QA pass rate meeting the order's quality threshold and ledger integrity verification.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isGated]
 * @param {ActionParam.PrimitiveType<"integer">} keyCountDelivered
 * @param {ActionParam.PrimitiveType<"integer">} keyCountExpected
 * @param {ActionParam.PrimitiveType<"string">} locale
 * @param {ActionParam.PrimitiveType<"timestamp">} [publishedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishTranslationLocale extends ActionDefinition<publishTranslationLocale.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishTranslationLocale';
    description: "Issues a publish for a target locale, gated by QA pass rate meeting the order's quality threshold and ledger integrity verification.";
    displayName: 'Publish Translation Locale';
    modifiedEntities: {
      TranslationPublish: {
        created: true;
        modified: false;
      };
    };
    parameters: publishTranslationLocale.ParamsDefinition;
    rid: 'ri.action.publish-translation-locale';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-translation-locale';

    signatures: publishTranslationLocale.Signatures;
  };
  apiName: 'publishTranslationLocale';
  type: 'action';
  unsanitizedApiName: 'publish-translation-locale';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishTranslationLocale: publishTranslationLocale = {
  apiName: 'publishTranslationLocale',
  type: 'action',
  unsanitizedApiName: 'publish-translation-locale',
  osdkMetadata: $osdkMetadata,
};
