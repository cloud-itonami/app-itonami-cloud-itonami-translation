import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace procureInferenceBackend {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    backendUrl: {
      displayName: 'BackendUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    costMicrodollars: {
      displayName: 'CostMicrodollars';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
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
    isFreeBackend: {
      displayName: 'IsFreeBackend';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sellerEndpoint: {
      displayName: 'SellerEndpoint';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    settledAt: {
      displayName: 'SettledAt';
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
   * Initiates procurement of inference capacity from an x402 catalog seller, checking FREE_BACKENDS to avoid paying for owned infrastructure.
   */
  export interface Params {
    readonly backendUrl: ActionParam.PrimitiveType<'string'>;

    readonly costMicrodollars: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFreeBackend?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sellerEndpoint: ActionParam.PrimitiveType<'string'>;

    readonly settledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates procurement of inference capacity from an x402 catalog seller, checking FREE_BACKENDS to avoid paying for owned infrastructure.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: procureInferenceBackend.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<procureInferenceBackend.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates procurement of inference capacity from an x402 catalog seller, checking FREE_BACKENDS to avoid paying for owned infrastructure.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} backendUrl
 * @param {ActionParam.PrimitiveType<"integer">} costMicrodollars
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFreeBackend]
 * @param {ActionParam.PrimitiveType<"string">} sellerEndpoint
 * @param {ActionParam.PrimitiveType<"timestamp">} [settledAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface procureInferenceBackend extends ActionDefinition<procureInferenceBackend.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'procureInferenceBackend';
    description: 'Initiates procurement of inference capacity from an x402 catalog seller, checking FREE_BACKENDS to avoid paying for owned infrastructure.';
    displayName: 'Procure Inference Backend';
    modifiedEntities: {
      InferenceProcurement: {
        created: true;
        modified: false;
      };
    };
    parameters: procureInferenceBackend.ParamsDefinition;
    rid: 'ri.action.procure-inference-backend';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'procure-inference-backend';

    signatures: procureInferenceBackend.Signatures;
  };
  apiName: 'procureInferenceBackend';
  type: 'action';
  unsanitizedApiName: 'procure-inference-backend';
  osdkMetadata: typeof $osdkMetadata;
}

export const procureInferenceBackend: procureInferenceBackend = {
  apiName: 'procureInferenceBackend',
  type: 'action',
  unsanitizedApiName: 'procure-inference-backend',
  osdkMetadata: $osdkMetadata,
};
