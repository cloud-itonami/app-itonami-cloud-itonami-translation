import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runQualityAssurance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    edgeSpaceDefectCount: {
      displayName: 'EdgeSpaceDefectCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    evaluatedAt: {
      displayName: 'EvaluatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    locale: {
      displayName: 'Locale';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    passRate: {
      displayName: 'PassRate';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    rtlViolationCount: {
      displayName: 'RtlViolationCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Executes QA evaluation on translated output for a locale, checking RTL direction, edge-space integrity, and key coverage.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly edgeSpaceDefectCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evaluatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly locale: ActionParam.PrimitiveType<'string'>;

    readonly passRate: ActionParam.PrimitiveType<'double'>;

    readonly rtlViolationCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes QA evaluation on translated output for a locale, checking RTL direction, edge-space integrity, and key coverage.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runQualityAssurance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runQualityAssurance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes QA evaluation on translated output for a locale, checking RTL direction, edge-space integrity, and key coverage.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [edgeSpaceDefectCount]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [evaluatedAt]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} locale
 * @param {ActionParam.PrimitiveType<"double">} passRate
 * @param {ActionParam.PrimitiveType<"integer">} rtlViolationCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runQualityAssurance extends ActionDefinition<runQualityAssurance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runQualityAssurance';
    description: 'Executes QA evaluation on translated output for a locale, checking RTL direction, edge-space integrity, and key coverage.';
    displayName: 'Run Quality Assurance';
    modifiedEntities: {
      QualityAssurance: {
        created: true;
        modified: false;
      };
    };
    parameters: runQualityAssurance.ParamsDefinition;
    rid: 'ri.action.run-quality-assurance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-quality-assurance';

    signatures: runQualityAssurance.Signatures;
  };
  apiName: 'runQualityAssurance';
  type: 'action';
  unsanitizedApiName: 'run-quality-assurance';
  osdkMetadata: typeof $osdkMetadata;
}

export const runQualityAssurance: runQualityAssurance = {
  apiName: 'runQualityAssurance',
  type: 'action',
  unsanitizedApiName: 'run-quality-assurance',
  osdkMetadata: $osdkMetadata,
};
