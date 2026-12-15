import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyStatuteCitation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    citationId: {
      displayName: 'CitationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    clauseId: {
      displayName: 'ClauseId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectiveDate: {
      displayName: 'EffectiveDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    statuteName: {
      displayName: 'StatuteName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    statuteUrl: {
      displayName: 'StatuteUrl';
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
   * Verifies a statute citation against the authoritative public source and marks it as verified.
   */
  export interface Params {
    readonly citationId: ActionParam.PrimitiveType<'string'>;

    readonly clauseId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly statuteName: ActionParam.PrimitiveType<'string'>;

    readonly statuteUrl: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Verifies a statute citation against the authoritative public source and marks it as verified.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyStatuteCitation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyStatuteCitation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Verifies a statute citation against the authoritative public source and marks it as verified.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} citationId
 * @param {ActionParam.PrimitiveType<"string">} [clauseId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [effectiveDate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"string">} statuteName
 * @param {ActionParam.PrimitiveType<"string">} statuteUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyStatuteCitation extends ActionDefinition<verifyStatuteCitation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyStatuteCitation';
    description: 'Verifies a statute citation against the authoritative public source and marks it as verified.';
    displayName: 'Verify Statute Citation';
    modifiedEntities: {
      StatuteCitation: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyStatuteCitation.ParamsDefinition;
    rid: 'ri.action.verify-statute-citation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-statute-citation';

    signatures: verifyStatuteCitation.Signatures;
  };
  apiName: 'verifyStatuteCitation';
  type: 'action';
  unsanitizedApiName: 'verify-statute-citation';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyStatuteCitation: verifyStatuteCitation = {
  apiName: 'verifyStatuteCitation',
  type: 'action',
  unsanitizedApiName: 'verify-statute-citation',
  osdkMetadata: $osdkMetadata,
};
