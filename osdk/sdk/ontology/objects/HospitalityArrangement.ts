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

export namespace HospitalityArrangement {
  export type PropertyKeys =
    | 'arrangementId'
    | 'capacity'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isConfirmed'
    | 'scheduledTime'
    | 'serviceType'
    | 'stayId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly stay: PilgrimLodgingStay.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ArrangementId'
     */
    readonly arrangementId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Capacity'
     */
    readonly capacity: $PropType['integer'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsConfirmed'
     */
    readonly isConfirmed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduledTime'
     */
    readonly scheduledTime: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ServiceType'
     */
    readonly serviceType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StayId'
     */
    readonly stayId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<HospitalityArrangement, HospitalityArrangement.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HospitalityArrangement.Props = keyof HospitalityArrangement.Props,
  > = $Osdk.Instance<HospitalityArrangement, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HospitalityArrangement.Props = keyof HospitalityArrangement.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HospitalityArrangement extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'HospitalityArrangement';
  primaryKeyApiName: 'arrangementId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HospitalityArrangement.ObjectSet;
    props: HospitalityArrangement.Props;
    linksType: HospitalityArrangement.Links;
    strictProps: HospitalityArrangement.StrictProps;
    requiredProps: 'arrangementId';
    apiName: 'HospitalityArrangement';
    description: 'A hospitality service arrangement such as meal service, sutra chanting session, or guided temple visit linked to a stay.';
    displayName: 'Hospitality Arrangement';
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
      stay: $ObjectMetadata.Link<PilgrimLodgingStay, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'arrangementId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ArrangementId'
       */
      arrangementId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Capacity'
       */
      capacity: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsConfirmed'
       */
      isConfirmed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduledTime'
       */
      scheduledTime: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ServiceType'
       */
      serviceType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StayId'
       */
      stayId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.HospitalityArrangement';
    status: 'ACTIVE';
    titleProperty: 'arrangementId';
    type: 'object';
    visibility: undefined;
  };
}

export const HospitalityArrangement = {
  type: 'object',
  apiName: 'HospitalityArrangement',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'arrangementId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HospitalityArrangement',
  },
} satisfies HospitalityArrangement & { internalDoNotUseMetadata: { rid: string } } as HospitalityArrangement;
