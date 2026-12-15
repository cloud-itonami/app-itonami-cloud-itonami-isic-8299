import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchTaskToOperator {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedAt: {
      displayName: 'AssignedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    assignmentId: {
      displayName: 'AssignmentId';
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
    gatesFailed: {
      displayName: 'GatesFailed';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    gatesPassed: {
      displayName: 'GatesPassed';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorApproved: {
      displayName: 'GovernorApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    llmAdvisorConfidence: {
      displayName: 'LlmAdvisorConfidence';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Creates a new TaskAssignment by evaluating all RoutingGovernor policy gates (clearance, capacity, certification, scope, sanctions) and assigning the WorkRequest to an eligible Oper
   */
  export interface Params {
    readonly assignedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly assignmentId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gatesFailed: ActionParam.PrimitiveType<'integer'>;

    readonly gatesPassed: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly llmAdvisorConfidence?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new TaskAssignment by evaluating all RoutingGovernor policy gates (clearance, capacity, certification, scope, sanctions) and assigning the WorkRequest to an eligible Oper
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchTaskToOperator.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchTaskToOperator.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new TaskAssignment by evaluating all RoutingGovernor policy gates (clearance, capacity, certification, scope, sanctions) and assigning the WorkRequest to an eligible Oper
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} assignedAt
 * @param {ActionParam.PrimitiveType<"string">} assignmentId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} gatesFailed
 * @param {ActionParam.PrimitiveType<"integer">} gatesPassed
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [governorApproved]
 * @param {ActionParam.PrimitiveType<"double">} [llmAdvisorConfidence]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchTaskToOperator extends ActionDefinition<dispatchTaskToOperator.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchTaskToOperator';
    description: 'Creates a new TaskAssignment by evaluating all RoutingGovernor policy gates (clearance, capacity, certification, scope, sanctions) and assigning the WorkRequest to an eligible Oper';
    displayName: 'Dispatch Task to Operator';
    modifiedEntities: {
      TaskAssignment: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchTaskToOperator.ParamsDefinition;
    rid: 'ri.action.dispatch-task-to-operator';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-task-to-operator';

    signatures: dispatchTaskToOperator.Signatures;
  };
  apiName: 'dispatchTaskToOperator';
  type: 'action';
  unsanitizedApiName: 'dispatch-task-to-operator';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchTaskToOperator: dispatchTaskToOperator = {
  apiName: 'dispatchTaskToOperator',
  type: 'action',
  unsanitizedApiName: 'dispatch-task-to-operator',
  osdkMetadata: $osdkMetadata,
};
