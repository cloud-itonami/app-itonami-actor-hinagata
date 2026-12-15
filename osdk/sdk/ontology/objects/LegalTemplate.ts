import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Clause } from './Clause.js';
import type { EsignEnvelope } from './EsignEnvelope.js';
import type { PublicationSnapshot } from './PublicationSnapshot.js';
import type { MaturityRecord } from './MaturityRecord.js';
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

export namespace LegalTemplate {
  export type PropertyKeys =
    | 'contentAddressCid'
    | 'createdAt'
    | 'egressPermitted'
    | 'envelopeId'
    | 'executionMode'
    | 'governanceStatus'
    | 'licenseType'
    | 'maturityLevel'
    | 'maturityRecordId'
    | 'publishedAt'
    | 'snapshotId'
    | 'templateBody'
    | 'templateId'
    | 'templateName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly clauses: Clause.ObjectSet;
    readonly envelope: $SingleLinkAccessor<EsignEnvelope>;
    readonly maturityRecord: $SingleLinkAccessor<MaturityRecord>;
    readonly snapshot: $SingleLinkAccessor<PublicationSnapshot>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ContentAddressCid'
     */
    readonly contentAddressCid: $PropType['string'] | undefined;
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
     *   display name: 'EnvelopeId'
     */
    readonly envelopeId: $PropType['string'] | undefined;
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
     *   display name: 'LicenseType'
     */
    readonly licenseType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaturityLevel'
     */
    readonly maturityLevel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaturityRecordId'
     */
    readonly maturityRecordId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PublishedAt'
     */
    readonly publishedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SnapshotId'
     */
    readonly snapshotId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TemplateBody'
     */
    readonly templateBody: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TemplateId'
     */
    readonly templateId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TemplateName'
     */
    readonly templateName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<LegalTemplate, LegalTemplate.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LegalTemplate.Props = keyof LegalTemplate.Props,
  > = $Osdk.Instance<LegalTemplate, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LegalTemplate.Props = keyof LegalTemplate.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LegalTemplate extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LegalTemplate';
  primaryKeyApiName: 'templateId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LegalTemplate.ObjectSet;
    props: LegalTemplate.Props;
    linksType: LegalTemplate.Links;
    strictProps: LegalTemplate.StrictProps;
    requiredProps: 'templateId';
    apiName: 'LegalTemplate';
    description: 'A content-addressed legal document template (contract, agreement, or covenant) published to the commons for reuse and adaptation.';
    displayName: 'Legal Template';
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
      clauses: $ObjectMetadata.Link<Clause, true>;
      envelope: $ObjectMetadata.Link<EsignEnvelope, false>;
      maturityRecord: $ObjectMetadata.Link<MaturityRecord, false>;
      snapshot: $ObjectMetadata.Link<PublicationSnapshot, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'templateId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ContentAddressCid'
       */
      contentAddressCid: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EnvelopeId'
       */
      envelopeId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'LicenseType'
       */
      licenseType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaturityLevel'
       */
      maturityLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaturityRecordId'
       */
      maturityRecordId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublishedAt'
       */
      publishedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SnapshotId'
       */
      snapshotId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TemplateBody'
       */
      templateBody: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TemplateId'
       */
      templateId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TemplateName'
       */
      templateName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.LegalTemplate';
    status: 'ACTIVE';
    titleProperty: 'templateId';
    type: 'object';
    visibility: undefined;
  };
}

export const LegalTemplate = {
  type: 'object',
  apiName: 'LegalTemplate',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'templateId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LegalTemplate',
  },
} satisfies LegalTemplate & { internalDoNotUseMetadata: { rid: string } } as LegalTemplate;
