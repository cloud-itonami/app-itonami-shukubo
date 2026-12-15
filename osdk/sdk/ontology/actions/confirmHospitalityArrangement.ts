import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace confirmHospitalityArrangement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    arrangementId: {
      displayName: 'ArrangementId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    capacity: {
      displayName: 'Capacity';
      multiplicity: false;
      nullable: true;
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
    isConfirmed: {
      displayName: 'IsConfirmed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    scheduledTime: {
      displayName: 'ScheduledTime';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    serviceType: {
      displayName: 'ServiceType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stayId: {
      displayName: 'StayId';
      multiplicity: false;
      nullable: true;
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
   * Confirms a hospitality service arrangement for a pilgrim stay, validating capacity and scheduling constraints.
   */
  export interface Params {
    readonly arrangementId: ActionParam.PrimitiveType<'string'>;

    readonly capacity?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConfirmed: ActionParam.PrimitiveType<'boolean'>;

    readonly scheduledTime: ActionParam.PrimitiveType<'timestamp'>;

    readonly serviceType: ActionParam.PrimitiveType<'string'>;

    readonly stayId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Confirms a hospitality service arrangement for a pilgrim stay, validating capacity and scheduling constraints.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: confirmHospitalityArrangement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<confirmHospitalityArrangement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Confirms a hospitality service arrangement for a pilgrim stay, validating capacity and scheduling constraints.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} arrangementId
 * @param {ActionParam.PrimitiveType<"integer">} [capacity]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isConfirmed
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledTime
 * @param {ActionParam.PrimitiveType<"string">} serviceType
 * @param {ActionParam.PrimitiveType<"string">} [stayId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface confirmHospitalityArrangement extends ActionDefinition<confirmHospitalityArrangement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'confirmHospitalityArrangement';
    description: 'Confirms a hospitality service arrangement for a pilgrim stay, validating capacity and scheduling constraints.';
    displayName: 'Confirm Hospitality Arrangement';
    modifiedEntities: {
      HospitalityArrangement: {
        created: true;
        modified: false;
      };
    };
    parameters: confirmHospitalityArrangement.ParamsDefinition;
    rid: 'ri.action.confirm-hospitality-arrangement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'confirm-hospitality-arrangement';

    signatures: confirmHospitalityArrangement.Signatures;
  };
  apiName: 'confirmHospitalityArrangement';
  type: 'action';
  unsanitizedApiName: 'confirm-hospitality-arrangement';
  osdkMetadata: typeof $osdkMetadata;
}

export const confirmHospitalityArrangement: confirmHospitalityArrangement = {
  apiName: 'confirmHospitalityArrangement',
  type: 'action',
  unsanitizedApiName: 'confirm-hospitality-arrangement',
  osdkMetadata: $osdkMetadata,
};
