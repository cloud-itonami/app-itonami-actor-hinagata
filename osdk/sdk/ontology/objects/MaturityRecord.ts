import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { LegalTemplate } from './LegalTemplate.js';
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

export namespace MaturityRecord {
  export type PropertyKeys =
    | 'adrIdentifier'
    | 'assessedAt'
    | 'createdAt'
    | 'currentLevel'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isPromotable'
    | 'maturityRecordId'
    | 'targetLevel'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governedTemplates: LegalTemplate.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AdrIdentifier'
     */
    readonly adrIdentifier: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AssessedAt'
     */
    readonly assessedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurrentLevel'
     */
    readonly currentLevel: $PropType['string'] | undefined;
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
     *   display name: 'IsPromotable'
     */
    readonly isPromotable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaturityRecordId'
     */
    readonly maturityRecordId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TargetLevel'
     */
    readonly targetLevel: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MaturityRecord, MaturityRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MaturityRecord.Props = keyof MaturityRecord.Props,
  > = $Osdk.Instance<MaturityRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MaturityRecord.Props = keyof MaturityRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MaturityRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MaturityRecord';
  primaryKeyApiName: 'maturityRecordId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MaturityRecord.ObjectSet;
    props: MaturityRecord.Props;
    linksType: MaturityRecord.Links;
    strictProps: MaturityRecord.StrictProps;
    requiredProps: 'maturityRecordId';
    apiName: 'MaturityRecord';
    description: 'A governance record tracking the maturity level and ADR status of a template or the commons as a whole.';
    displayName: 'Maturity Record';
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
      governedTemplates: $ObjectMetadata.Link<LegalTemplate, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'maturityRecordId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AdrIdentifier'
       */
      adrIdentifier: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AssessedAt'
       */
      assessedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrentLevel'
       */
      currentLevel: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsPromotable'
       */
      isPromotable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaturityRecordId'
       */
      maturityRecordId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetLevel'
       */
      targetLevel: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.MaturityRecord';
    status: 'ACTIVE';
    titleProperty: 'maturityRecordId';
    type: 'object';
    visibility: undefined;
  };
}

export const MaturityRecord = {
  type: 'object',
  apiName: 'MaturityRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'maturityRecordId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MaturityRecord',
  },
} satisfies MaturityRecord & { internalDoNotUseMetadata: { rid: string } } as MaturityRecord;
