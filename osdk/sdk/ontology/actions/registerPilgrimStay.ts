import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerPilgrimStay {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    arrangementId: {
      displayName: 'ArrangementId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    checkInDate: {
      displayName: 'CheckInDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    checkOutDate: {
      displayName: 'CheckOutDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    facilityId: {
      displayName: 'FacilityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    handoffId: {
      displayName: 'HandoffId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isOccupied: {
      displayName: 'IsOccupied';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    pilgrimName: {
      displayName: 'PilgrimName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    roomNumber: {
      displayName: 'RoomNumber';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    stayId: {
      displayName: 'StayId';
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
   * Registers a new pilgrim lodging stay record with check-in and check-out dates, assigning a room and marking occupancy.
   */
  export interface Params {
    readonly arrangementId?: ActionParam.PrimitiveType<'string'> | null;

    readonly checkInDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly checkOutDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly facilityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly handoffId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isOccupied?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly pilgrimName: ActionParam.PrimitiveType<'string'>;

    readonly roomNumber?: ActionParam.PrimitiveType<'string'> | null;

    readonly stayId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new pilgrim lodging stay record with check-in and check-out dates, assigning a room and marking occupancy.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerPilgrimStay.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerPilgrimStay.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new pilgrim lodging stay record with check-in and check-out dates, assigning a room and marking occupancy.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [arrangementId]
 * @param {ActionParam.PrimitiveType<"timestamp">} checkInDate
 * @param {ActionParam.PrimitiveType<"timestamp">} checkOutDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [facilityId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [handoffId]
 * @param {ActionParam.PrimitiveType<"boolean">} [isOccupied]
 * @param {ActionParam.PrimitiveType<"string">} pilgrimName
 * @param {ActionParam.PrimitiveType<"string">} [roomNumber]
 * @param {ActionParam.PrimitiveType<"string">} stayId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerPilgrimStay extends ActionDefinition<registerPilgrimStay.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerPilgrimStay';
    description: 'Registers a new pilgrim lodging stay record with check-in and check-out dates, assigning a room and marking occupancy.';
    displayName: 'Register Pilgrim Stay';
    modifiedEntities: {
      PilgrimLodgingStay: {
        created: true;
        modified: false;
      };
    };
    parameters: registerPilgrimStay.ParamsDefinition;
    rid: 'ri.action.register-pilgrim-stay';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-pilgrim-stay';

    signatures: registerPilgrimStay.Signatures;
  };
  apiName: 'registerPilgrimStay';
  type: 'action';
  unsanitizedApiName: 'register-pilgrim-stay';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerPilgrimStay: registerPilgrimStay = {
  apiName: 'registerPilgrimStay',
  type: 'action',
  unsanitizedApiName: 'register-pilgrim-stay',
  osdkMetadata: $osdkMetadata,
};
