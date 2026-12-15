import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RoutingGovernorPolicy } from './RoutingGovernorPolicy.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace TaskAssignment {
  export type PropertyKeys =
    | 'assignedAt'
    | 'assignmentId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'gatesFailed'
    | 'gatesPassed'
    | 'governanceStatus'
    | 'governorApproved'
    | 'llmAdvisorConfidence'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governedAssignments: RoutingGovernorPolicy.ObjectSet;
    readonly ledgerEntries: AuditLedgerEntry.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssignedAt'
     */
    readonly assignedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AssignmentId'
     */
    readonly assignmentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GatesFailed'
     */
    readonly gatesFailed: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GatesPassed'
     */
    readonly gatesPassed: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernorApproved'
     */
    readonly governorApproved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LlmAdvisorConfidence'
     */
    readonly llmAdvisorConfidence: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TaskAssignment, TaskAssignment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TaskAssignment.Props = keyof TaskAssignment.Props,
  > = $Osdk.Instance<TaskAssignment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TaskAssignment.Props = keyof TaskAssignment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TaskAssignment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TaskAssignment';
  primaryKeyApiName: 'assignmentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TaskAssignment.ObjectSet;
    props: TaskAssignment.Props;
    linksType: TaskAssignment.Links;
    strictProps: TaskAssignment.StrictProps;
    requiredProps: 'assignmentId';
    apiName: 'TaskAssignment';
    description: 'A record linking a specific work request to a specific operator, produced by the RoutingGovernor after all policy gates pass.';
    displayName: 'Task Assignment';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      governedAssignments: $ObjectMetadata.Link<RoutingGovernorPolicy, true>;
      ledgerEntries: $ObjectMetadata.Link<AuditLedgerEntry, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'assignmentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssignedAt'
       */
      assignedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AssignmentId'
       */
      assignmentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GatesFailed'
       */
      gatesFailed: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GatesPassed'
       */
      gatesPassed: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernorApproved'
       */
      governorApproved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LlmAdvisorConfidence'
       */
      llmAdvisorConfidence: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.TaskAssignment';
    status: 'ACTIVE';
    titleProperty: 'assignmentId';
    type: 'object';
    visibility: undefined;
  };
}

export const TaskAssignment = {
  type: 'object',
  apiName: 'TaskAssignment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'assignmentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TaskAssignment',
  },
} satisfies TaskAssignment & { internalDoNotUseMetadata: { rid: string } } as TaskAssignment;
