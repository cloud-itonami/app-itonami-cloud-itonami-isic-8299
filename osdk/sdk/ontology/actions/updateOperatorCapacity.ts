import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateOperatorCapacity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    certificationTier: {
      displayName: 'CertificationTier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentLoadHours: {
      displayName: 'CurrentLoadHours';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    displayName: {
      displayName: 'DisplayName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    operatorId: {
      displayName: 'OperatorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requestId: {
      displayName: 'RequestId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sanctionsScreeningPassed: {
      displayName: 'SanctionsScreeningPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    screeningCompletedAt: {
      displayName: 'ScreeningCompletedAt';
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
    weeklyCapacityHours: {
      displayName: 'WeeklyCapacityHours';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Adjusts the currentLoadHours on an OperatorProfile to reflect newly accepted or released work, enforcing the weeklyCapacityHours ceiling.
   */
  export interface Params {
    readonly certificationTier: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentLoadHours?: ActionParam.PrimitiveType<'integer'> | null;

    readonly displayName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly operatorId: ActionParam.PrimitiveType<'string'>;

    readonly requestId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sanctionsScreeningPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly screeningCompletedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly weeklyCapacityHours: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adjusts the currentLoadHours on an OperatorProfile to reflect newly accepted or released work, enforcing the weeklyCapacityHours ceiling.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateOperatorCapacity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateOperatorCapacity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adjusts the currentLoadHours on an OperatorProfile to reflect newly accepted or released work, enforcing the weeklyCapacityHours ceiling.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} certificationTier
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [currentLoadHours]
 * @param {ActionParam.PrimitiveType<"string">} displayName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} operatorId
 * @param {ActionParam.PrimitiveType<"string">} [requestId]
 * @param {ActionParam.PrimitiveType<"boolean">} [sanctionsScreeningPassed]
 * @param {ActionParam.PrimitiveType<"timestamp">} [screeningCompletedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} weeklyCapacityHours
 */
export interface updateOperatorCapacity extends ActionDefinition<updateOperatorCapacity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateOperatorCapacity';
    description: 'Adjusts the currentLoadHours on an OperatorProfile to reflect newly accepted or released work, enforcing the weeklyCapacityHours ceiling.';
    displayName: 'Update Operator Capacity';
    modifiedEntities: {
      OperatorProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: updateOperatorCapacity.ParamsDefinition;
    rid: 'ri.action.update-operator-capacity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-operator-capacity';

    signatures: updateOperatorCapacity.Signatures;
  };
  apiName: 'updateOperatorCapacity';
  type: 'action';
  unsanitizedApiName: 'update-operator-capacity';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateOperatorCapacity: updateOperatorCapacity = {
  apiName: 'updateOperatorCapacity',
  type: 'action',
  unsanitizedApiName: 'update-operator-capacity',
  osdkMetadata: $osdkMetadata,
};
