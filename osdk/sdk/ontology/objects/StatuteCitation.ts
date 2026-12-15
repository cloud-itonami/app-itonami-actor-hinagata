import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Clause } from './Clause.js';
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

export namespace StatuteCitation {
  export type PropertyKeys =
    | 'citationId'
    | 'clauseId'
    | 'createdAt'
    | 'effectiveDate'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isVerified'
    | 'jurisdictionCode'
    | 'statuteName'
    | 'statuteUrl'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly boundClause: $SingleLinkAccessor<Clause>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CitationId'
     */
    readonly citationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ClauseId'
     */
    readonly clauseId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EffectiveDate'
     */
    readonly effectiveDate: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsVerified'
     */
    readonly isVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JurisdictionCode'
     */
    readonly jurisdictionCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StatuteName'
     */
    readonly statuteName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StatuteUrl'
     */
    readonly statuteUrl: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<StatuteCitation, StatuteCitation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StatuteCitation.Props = keyof StatuteCitation.Props,
  > = $Osdk.Instance<StatuteCitation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StatuteCitation.Props = keyof StatuteCitation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface StatuteCitation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'StatuteCitation';
  primaryKeyApiName: 'citationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: StatuteCitation.ObjectSet;
    props: StatuteCitation.Props;
    linksType: StatuteCitation.Links;
    strictProps: StatuteCitation.StrictProps;
    requiredProps: 'citationId';
    apiName: 'StatuteCitation';
    description: 'A reference to an actual public statute that a clause is bound to, enabling legal provenance tracking.';
    displayName: 'Statute Citation';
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
      boundClause: $ObjectMetadata.Link<Clause, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'citationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CitationId'
       */
      citationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClauseId'
       */
      clauseId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectiveDate'
       */
      effectiveDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsVerified'
       */
      isVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JurisdictionCode'
       */
      jurisdictionCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StatuteName'
       */
      statuteName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StatuteUrl'
       */
      statuteUrl: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.StatuteCitation';
    status: 'ACTIVE';
    titleProperty: 'citationId';
    type: 'object';
    visibility: undefined;
  };
}

export const StatuteCitation = {
  type: 'object',
  apiName: 'StatuteCitation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'citationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.StatuteCitation',
  },
} satisfies StatuteCitation & { internalDoNotUseMetadata: { rid: string } } as StatuteCitation;
