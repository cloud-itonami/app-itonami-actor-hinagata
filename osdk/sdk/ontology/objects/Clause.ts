import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { LegalTemplate } from './LegalTemplate.js';
import type { StatuteCitation } from './StatuteCitation.js';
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

export namespace Clause {
  export type PropertyKeys =
    | 'clauseCategory'
    | 'clauseId'
    | 'clauseText'
    | 'coverageScore'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isReusable'
    | 'statuteCitationKey'
    | 'templateId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly parentTemplate: $SingleLinkAccessor<LegalTemplate>;
    readonly statuteCitations: StatuteCitation.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ClauseCategory'
     */
    readonly clauseCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ClauseId'
     */
    readonly clauseId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ClauseText'
     */
    readonly clauseText: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CoverageScore'
     */
    readonly coverageScore: $PropType['double'] | undefined;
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
     *   display name: 'IsReusable'
     */
    readonly isReusable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StatuteCitationKey'
     */
    readonly statuteCitationKey: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TemplateId'
     */
    readonly templateId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<Clause, Clause.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Clause.Props = keyof Clause.Props,
  > = $Osdk.Instance<Clause, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Clause.Props = keyof Clause.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Clause extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Clause';
  primaryKeyApiName: 'clauseId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Clause.ObjectSet;
    props: Clause.Props;
    linksType: Clause.Links;
    strictProps: Clause.StrictProps;
    requiredProps: 'clauseId';
    apiName: 'Clause';
    description: 'A decomposed, reusable legal clause extracted from a template and bound to the actual public statute it rests on.';
    displayName: 'Reusable Clause';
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
      parentTemplate: $ObjectMetadata.Link<LegalTemplate, false>;
      statuteCitations: $ObjectMetadata.Link<StatuteCitation, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'clauseId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ClauseCategory'
       */
      clauseCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClauseId'
       */
      clauseId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClauseText'
       */
      clauseText: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CoverageScore'
       */
      coverageScore: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'IsReusable'
       */
      isReusable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StatuteCitationKey'
       */
      statuteCitationKey: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TemplateId'
       */
      templateId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.Clause';
    status: 'ACTIVE';
    titleProperty: 'clauseId';
    type: 'object';
    visibility: undefined;
  };
}

export const Clause = {
  type: 'object',
  apiName: 'Clause',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'clauseId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Clause',
  },
} satisfies Clause & { internalDoNotUseMetadata: { rid: string } } as Clause;
