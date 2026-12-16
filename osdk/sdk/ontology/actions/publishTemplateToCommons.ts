import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishTemplateToCommons {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    contentAddressCid: {
      displayName: 'ContentAddressCid';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isPublishable: {
      displayName: 'IsPublishable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastModifiedAt: {
      displayName: 'LastModifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    licenseIdentifier: {
      displayName: 'LicenseIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    maturityLevel: {
      displayName: 'MaturityLevel';
      multiplicity: false;
      nullable: true;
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
    templateTitle: {
      displayName: 'TemplateTitle';
      multiplicity: false;
      nullable: false;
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
   * Content-addresses the template body to a kotoba IPFS CIDv1 and marks the template as publishable, making it available in the fair, openly-licensed legal template commons.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly contentAddressCid: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublishable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastModifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly licenseIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly maturityLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly templateTitle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Content-addresses the template body to a kotoba IPFS CIDv1 and marks the template as publishable, making it available in the fair, openly-licensed legal template commons.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishTemplateToCommons.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishTemplateToCommons.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Content-addresses the template body to a kotoba IPFS CIDv1 and marks the template as publishable, making it available in the fair, openly-licensed legal template commons.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} contentAddressCid
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublishable]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModifiedAt]
 * @param {ActionParam.PrimitiveType<"string">} licenseIdentifier
 * @param {ActionParam.PrimitiveType<"string">} [maturityLevel]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} templateTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishTemplateToCommons extends ActionDefinition<publishTemplateToCommons.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishTemplateToCommons';
    description: 'Content-addresses the template body to a kotoba IPFS CIDv1 and marks the template as publishable, making it available in the fair, openly-licensed legal template commons.';
    displayName: 'Publish Template to Commons';
    modifiedEntities: {
      LegalTemplate: {
        created: true;
        modified: false;
      };
    };
    parameters: publishTemplateToCommons.ParamsDefinition;
    rid: 'ri.action.publish-template-to-commons';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-template-to-commons';

    signatures: publishTemplateToCommons.Signatures;
  };
  apiName: 'publishTemplateToCommons';
  type: 'action';
  unsanitizedApiName: 'publish-template-to-commons';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishTemplateToCommons: publishTemplateToCommons = {
  apiName: 'publishTemplateToCommons',
  type: 'action',
  unsanitizedApiName: 'publish-template-to-commons',
  osdkMetadata: $osdkMetadata,
};
