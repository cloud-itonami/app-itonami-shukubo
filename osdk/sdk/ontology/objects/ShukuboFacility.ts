import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PilgrimLodgingStay } from './PilgrimLodgingStay.js';
import type { SocialPostRecord } from './SocialPostRecord.js';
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

export namespace ShukuboFacility {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'facilityId'
    | 'facilityName'
    | 'governanceStatus'
    | 'isActive'
    | 'lastInspectionDate'
    | 'totalCapacity'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly posts: SocialPostRecord.ObjectSet;
    readonly stays: PilgrimLodgingStay.ObjectSet;
  }

  export interface Props {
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
    readonly facilityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'FacilityName'
     */
    readonly facilityName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastInspectionDate'
     */
    readonly lastInspectionDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalCapacity'
     */
    readonly totalCapacity: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ShukuboFacility, ShukuboFacility.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ShukuboFacility.Props = keyof ShukuboFacility.Props,
  > = $Osdk.Instance<ShukuboFacility, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ShukuboFacility.Props = keyof ShukuboFacility.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ShukuboFacility extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ShukuboFacility';
  primaryKeyApiName: 'facilityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ShukuboFacility.ObjectSet;
    props: ShukuboFacility.Props;
    linksType: ShukuboFacility.Links;
    strictProps: ShukuboFacility.StrictProps;
    requiredProps: 'facilityId';
    apiName: 'ShukuboFacility';
    description: 'A physical shukubo (pilgrim-lodging) facility within the Itonami public-operations plane, with capacity and operational status.';
    displayName: 'Shukubo Facility';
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
      posts: $ObjectMetadata.Link<SocialPostRecord, true>;
      stays: $ObjectMetadata.Link<PilgrimLodgingStay, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'facilityId';
    primaryKeyType: 'string';
    properties: {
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
      facilityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FacilityName'
       */
      facilityName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastInspectionDate'
       */
      lastInspectionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalCapacity'
       */
      totalCapacity: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.ShukuboFacility';
    status: 'ACTIVE';
    titleProperty: 'facilityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ShukuboFacility = {
  type: 'object',
  apiName: 'ShukuboFacility',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'facilityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ShukuboFacility',
  },
} satisfies ShukuboFacility & { internalDoNotUseMetadata: { rid: string } } as ShukuboFacility;
