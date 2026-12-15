import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PilgrimLodgingStay } from './PilgrimLodgingStay.js';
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

export namespace SelfBookHandoff {
  export type PropertyKeys =
    | 'commissionRate'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'externalPlatform'
    | 'governanceStatus'
    | 'handoffId'
    | 'handoffTimestamp'
    | 'isReconciled'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly resolvedStays: PilgrimLodgingStay.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CommissionRate'
     */
    readonly commissionRate: $PropType['double'] | undefined;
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
     *   display name: 'ExternalPlatform'
     */
    readonly externalPlatform: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HandoffId'
     */
    readonly handoffId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'HandoffTimestamp'
     */
    readonly handoffTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsReconciled'
     */
    readonly isReconciled: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SelfBookHandoff, SelfBookHandoff.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SelfBookHandoff.Props = keyof SelfBookHandoff.Props,
  > = $Osdk.Instance<SelfBookHandoff, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SelfBookHandoff.Props = keyof SelfBookHandoff.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SelfBookHandoff extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SelfBookHandoff';
  primaryKeyApiName: 'handoffId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SelfBookHandoff.ObjectSet;
    props: SelfBookHandoff.Props;
    linksType: SelfBookHandoff.Links;
    strictProps: SelfBookHandoff.StrictProps;
    requiredProps: 'handoffId';
    apiName: 'SelfBookHandoff';
    description: 'An external self-booking handoff record where a pilgrim independently books through an external platform and hands off to the shukubo system.';
    displayName: 'Self-Book Handoff';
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
      resolvedStays: $ObjectMetadata.Link<PilgrimLodgingStay, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'handoffId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CommissionRate'
       */
      commissionRate: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'ExternalPlatform'
       */
      externalPlatform: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HandoffId'
       */
      handoffId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HandoffTimestamp'
       */
      handoffTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsReconciled'
       */
      isReconciled: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.SelfBookHandoff';
    status: 'ACTIVE';
    titleProperty: 'handoffId';
    type: 'object';
    visibility: undefined;
  };
}

export const SelfBookHandoff = {
  type: 'object',
  apiName: 'SelfBookHandoff',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'handoffId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SelfBookHandoff',
  },
} satisfies SelfBookHandoff & { internalDoNotUseMetadata: { rid: string } } as SelfBookHandoff;
