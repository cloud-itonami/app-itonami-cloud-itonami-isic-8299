import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace revokeTaskAssignment {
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
   * Revokes an active TaskAssignment, returning the WorkRequest to pending status and releasing the operator's capacity commitment.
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
     * Revokes an active TaskAssignment, returning the WorkRequest to pending status and releasing the operator's capacity commitment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: revokeTaskAssignment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<revokeTaskAssignment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Revokes an active TaskAssignment, returning the WorkRequest to pending status and releasing the operator's capacity commitment.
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
export interface revokeTaskAssignment extends ActionDefinition<revokeTaskAssignment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revokeTaskAssignment';
    description: "Revokes an active TaskAssignment, returning the WorkRequest to pending status and releasing the operator's capacity commitment.";
    displayName: 'Revoke Task Assignment';
    modifiedEntities: {
      TaskAssignment: {
        created: true;
        modified: false;
      };
    };
    parameters: revokeTaskAssignment.ParamsDefinition;
    rid: 'ri.action.revoke-task-assignment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revoke-task-assignment';

    signatures: revokeTaskAssignment.Signatures;
  };
  apiName: 'revokeTaskAssignment';
  type: 'action';
  unsanitizedApiName: 'revoke-task-assignment';
  osdkMetadata: typeof $osdkMetadata;
}

export const revokeTaskAssignment: revokeTaskAssignment = {
  apiName: 'revokeTaskAssignment',
  type: 'action',
  unsanitizedApiName: 'revoke-task-assignment',
  osdkMetadata: $osdkMetadata,
};
