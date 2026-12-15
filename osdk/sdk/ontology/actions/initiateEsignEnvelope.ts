import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateEsignEnvelope {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isCompleted: {
      displayName: 'IsCompleted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    signatureStatus: {
      displayName: 'SignatureStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    signerIdentity: {
      displayName: 'SignerIdentity';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    templateRef: {
      displayName: 'TemplateRef';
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
   * Creates a new electronic signature envelope wrapping a template for execution by identified signers.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly envelopeId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompleted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly signatureStatus: ActionParam.PrimitiveType<'string'>;

    readonly signerIdentity: ActionParam.PrimitiveType<'string'>;

    readonly templateRef: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new electronic signature envelope wrapping a template for execution by identified signers.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateEsignEnvelope.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateEsignEnvelope.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new electronic signature envelope wrapping a template for execution by identified signers.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} envelopeId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompleted]
 * @param {ActionParam.PrimitiveType<"string">} signatureStatus
 * @param {ActionParam.PrimitiveType<"string">} signerIdentity
 * @param {ActionParam.PrimitiveType<"string">} templateRef
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateEsignEnvelope extends ActionDefinition<initiateEsignEnvelope.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateEsignEnvelope';
    description: 'Creates a new electronic signature envelope wrapping a template for execution by identified signers.';
    displayName: 'Initiate E-Signature Envelope';
    modifiedEntities: {
      EsignEnvelope: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateEsignEnvelope.ParamsDefinition;
    rid: 'ri.action.initiate-esign-envelope';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-esign-envelope';

    signatures: initiateEsignEnvelope.Signatures;
  };
  apiName: 'initiateEsignEnvelope';
  type: 'action';
  unsanitizedApiName: 'initiate-esign-envelope';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateEsignEnvelope: initiateEsignEnvelope = {
  apiName: 'initiateEsignEnvelope',
  type: 'action',
  unsanitizedApiName: 'initiate-esign-envelope',
  osdkMetadata: $osdkMetadata,
};
