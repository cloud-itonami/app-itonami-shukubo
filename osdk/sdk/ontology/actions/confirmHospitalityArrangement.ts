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
    arrangementActive: {
      displayName: 'ArrangementActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    arrangementType: {
      displayName: 'ArrangementType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    confirmedAt: {
      displayName: 'ConfirmedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    costYen: {
      displayName: 'CostYen';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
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
   * Confirms a hospitality arrangement for a pilgrim stay.
   */
  export interface Params {
    readonly arrangementActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly arrangementType: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly confirmedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly costYen: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Confirms a hospitality arrangement for a pilgrim stay.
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
 * Confirms a hospitality arrangement for a pilgrim stay.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [arrangementActive]
 * @param {ActionParam.PrimitiveType<"string">} arrangementType
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} confirmedAt
 * @param {ActionParam.PrimitiveType<"double">} costYen
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface confirmHospitalityArrangement extends ActionDefinition<confirmHospitalityArrangement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'confirmHospitalityArrangement';
    description: 'Confirms a hospitality arrangement for a pilgrim stay.';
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
