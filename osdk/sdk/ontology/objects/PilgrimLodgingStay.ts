import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { HospitalityArrangement } from './HospitalityArrangement.js';
import type { ShukuboFacility } from './ShukuboFacility.js';
import type { SelfBookHandoff } from './SelfBookHandoff.js';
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

export namespace PilgrimLodgingStay {
  export type PropertyKeys =
    | 'arrangementId'
    | 'checkInDate'
    | 'checkOutDate'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'facilityId'
    | 'governanceStatus'
    | 'handoffId'
    | 'isOccupied'
    | 'pilgrimName'
    | 'roomNumber'
    | 'stayId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly arrangements: $SingleLinkAccessor<HospitalityArrangement>;
    readonly facility: $SingleLinkAccessor<ShukuboFacility>;
    readonly handoff: $SingleLinkAccessor<SelfBookHandoff>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ArrangementId'
     */
    readonly arrangementId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CheckInDate'
     */
    readonly checkInDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CheckOutDate'
     */
    readonly checkOutDate: $PropType['timestamp'] | undefined;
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
     *   display name: 'FacilityId'
     */
    readonly facilityId: $PropType['string'] | undefined;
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
    readonly handoffId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsOccupied'
     */
    readonly isOccupied: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PilgrimName'
     */
    readonly pilgrimName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RoomNumber'
     */
    readonly roomNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StayId'
     */
    readonly stayId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<PilgrimLodgingStay, PilgrimLodgingStay.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PilgrimLodgingStay.Props = keyof PilgrimLodgingStay.Props,
  > = $Osdk.Instance<PilgrimLodgingStay, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PilgrimLodgingStay.Props = keyof PilgrimLodgingStay.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PilgrimLodgingStay extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PilgrimLodgingStay';
  primaryKeyApiName: 'stayId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PilgrimLodgingStay.ObjectSet;
    props: PilgrimLodgingStay.Props;
    linksType: PilgrimLodgingStay.Links;
    strictProps: PilgrimLodgingStay.StrictProps;
    requiredProps: 'stayId';
    apiName: 'PilgrimLodgingStay';
    description: 'A booked stay record for a pilgrim at a shukubo facility, tracking occupancy, dates, and hospitality arrangements.';
    displayName: 'Pilgrim Lodging Stay';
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
      arrangements: $ObjectMetadata.Link<HospitalityArrangement, false>;
      facility: $ObjectMetadata.Link<ShukuboFacility, false>;
      handoff: $ObjectMetadata.Link<SelfBookHandoff, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'stayId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ArrangementId'
       */
      arrangementId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CheckInDate'
       */
      checkInDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CheckOutDate'
       */
      checkOutDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'FacilityId'
       */
      facilityId: $PropertyDef<'string', 'nullable', 'single'>;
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
      handoffId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsOccupied'
       */
      isOccupied: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PilgrimName'
       */
      pilgrimName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RoomNumber'
       */
      roomNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StayId'
       */
      stayId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.PilgrimLodgingStay';
    status: 'ACTIVE';
    titleProperty: 'stayId';
    type: 'object';
    visibility: undefined;
  };
}

export const PilgrimLodgingStay = {
  type: 'object',
  apiName: 'PilgrimLodgingStay',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'stayId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PilgrimLodgingStay',
  },
} satisfies PilgrimLodgingStay & { internalDoNotUseMetadata: { rid: string } } as PilgrimLodgingStay;
