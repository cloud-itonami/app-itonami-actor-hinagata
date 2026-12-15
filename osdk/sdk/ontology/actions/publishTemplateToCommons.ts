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
    envelopeId: {
      displayName: 'EnvelopeId';
      multiplicity: false;
      nullable: true;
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
    licenseType: {
      displayName: 'LicenseType';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    maturityLevel: {
      displayName: 'MaturityLevel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    maturityRecordId: {
      displayName: 'MaturityRecordId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    publishedAt: {
      displayName: 'PublishedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    snapshotId: {
      displayName: 'SnapshotId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    templateBody: {
      displayName: 'TemplateBody';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    templateId: {
      displayName: 'TemplateId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    templateName: {
      displayName: 'TemplateName';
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
   * Content-addresses the template body to a kotoba IPFS CIDv1 and marks the template as published to the commons.
   */
  export interface Params {
    readonly contentAddressCid: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly envelopeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly licenseType?: ActionParam.PrimitiveType<'string'> | null;

    readonly maturityLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly maturityRecordId?: ActionParam.PrimitiveType<'string'> | null;

    readonly publishedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly snapshotId?: ActionParam.PrimitiveType<'string'> | null;

    readonly templateBody: ActionParam.PrimitiveType<'string'>;

    readonly templateId: ActionParam.PrimitiveType<'string'>;

    readonly templateName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Content-addresses the template body to a kotoba IPFS CIDv1 and marks the template as published to the commons.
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
 * Content-addresses the template body to a kotoba IPFS CIDv1 and marks the template as published to the commons.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} contentAddressCid
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [envelopeId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [licenseType]
 * @param {ActionParam.PrimitiveType<"string">} [maturityLevel]
 * @param {ActionParam.PrimitiveType<"string">} [maturityRecordId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [publishedAt]
 * @param {ActionParam.PrimitiveType<"string">} [snapshotId]
 * @param {ActionParam.PrimitiveType<"string">} templateBody
 * @param {ActionParam.PrimitiveType<"string">} templateId
 * @param {ActionParam.PrimitiveType<"string">} templateName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishTemplateToCommons extends ActionDefinition<publishTemplateToCommons.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishTemplateToCommons';
    description: 'Content-addresses the template body to a kotoba IPFS CIDv1 and marks the template as published to the commons.';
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
