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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    checkInTime: {
      displayName: 'CheckInTime';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    checkOutTime: {
      displayName: 'CheckOutTime';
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
    lodgingActive: {
      displayName: 'LodgingActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    nightsBooked: {
      displayName: 'NightsBooked';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    pilgrimAlias: {
      displayName: 'PilgrimAlias';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
   * Registers a new pilgrim lodging stay against an active facility.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly checkInTime: ActionParam.PrimitiveType<'timestamp'>;

    readonly checkOutTime: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lodgingActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly nightsBooked?: ActionParam.PrimitiveType<'integer'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly pilgrimAlias: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new pilgrim lodging stay against an active facility.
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
 * Registers a new pilgrim lodging stay against an active facility.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} checkInTime
 * @param {ActionParam.PrimitiveType<"timestamp">} checkOutTime
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [lodgingActive]
 * @param {ActionParam.PrimitiveType<"integer">} [nightsBooked]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} pilgrimAlias
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerPilgrimStay extends ActionDefinition<registerPilgrimStay.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerPilgrimStay';
    description: 'Registers a new pilgrim lodging stay against an active facility.';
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
