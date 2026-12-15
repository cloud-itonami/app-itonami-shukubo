import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reconcileSelfBookHandoff {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    commissionRate: {
      displayName: 'CommissionRate';
      multiplicity: false;
      nullable: true;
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    externalPlatform: {
      displayName: 'ExternalPlatform';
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
    handoffId: {
      displayName: 'HandoffId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    handoffTimestamp: {
      displayName: 'HandoffTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isReconciled: {
      displayName: 'IsReconciled';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Reconciles an external self-booking handoff against internal stay records, enforcing the zero-commission invariant.
   */
  export interface Params {
    readonly commissionRate?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly externalPlatform: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly handoffId: ActionParam.PrimitiveType<'string'>;

    readonly handoffTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly isReconciled: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Reconciles an external self-booking handoff against internal stay records, enforcing the zero-commission invariant.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reconcileSelfBookHandoff.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reconcileSelfBookHandoff.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Reconciles an external self-booking handoff against internal stay records, enforcing the zero-commission invariant.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [commissionRate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} externalPlatform
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} handoffId
 * @param {ActionParam.PrimitiveType<"timestamp">} handoffTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} isReconciled
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reconcileSelfBookHandoff extends ActionDefinition<reconcileSelfBookHandoff.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reconcileSelfBookHandoff';
    description: 'Reconciles an external self-booking handoff against internal stay records, enforcing the zero-commission invariant.';
    displayName: 'Reconcile Self-Book Handoff';
    modifiedEntities: {
      SelfBookHandoff: {
        created: true;
        modified: false;
      };
    };
    parameters: reconcileSelfBookHandoff.ParamsDefinition;
    rid: 'ri.action.reconcile-self-book-handoff';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reconcile-self-book-handoff';

    signatures: reconcileSelfBookHandoff.Signatures;
  };
  apiName: 'reconcileSelfBookHandoff';
  type: 'action';
  unsanitizedApiName: 'reconcile-self-book-handoff';
  osdkMetadata: typeof $osdkMetadata;
}

export const reconcileSelfBookHandoff: reconcileSelfBookHandoff = {
  apiName: 'reconcileSelfBookHandoff',
  type: 'action',
  unsanitizedApiName: 'reconcile-self-book-handoff',
  osdkMetadata: $osdkMetadata,
};
