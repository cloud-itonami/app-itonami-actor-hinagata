import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace bindClauseToStatute {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    clauseCategory: {
      displayName: 'ClauseCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    clauseId: {
      displayName: 'ClauseId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    clauseText: {
      displayName: 'ClauseText';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    coverageScore: {
      displayName: 'CoverageScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    isReusable: {
      displayName: 'IsReusable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    statuteCitationKey: {
      displayName: 'StatuteCitationKey';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    templateId: {
      displayName: 'TemplateId';
      multiplicity: false;
      nullable: true;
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
   * Establishes the legal provenance link between a reusable clause and the actual public statute it rests on.
   */
  export interface Params {
    readonly clauseCategory: ActionParam.PrimitiveType<'string'>;

    readonly clauseId: ActionParam.PrimitiveType<'string'>;

    readonly clauseText: ActionParam.PrimitiveType<'string'>;

    readonly coverageScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReusable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly statuteCitationKey: ActionParam.PrimitiveType<'string'>;

    readonly templateId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Establishes the legal provenance link between a reusable clause and the actual public statute it rests on.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: bindClauseToStatute.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<bindClauseToStatute.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Establishes the legal provenance link between a reusable clause and the actual public statute it rests on.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} clauseCategory
 * @param {ActionParam.PrimitiveType<"string">} clauseId
 * @param {ActionParam.PrimitiveType<"string">} clauseText
 * @param {ActionParam.PrimitiveType<"double">} [coverageScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isReusable]
 * @param {ActionParam.PrimitiveType<"string">} statuteCitationKey
 * @param {ActionParam.PrimitiveType<"string">} [templateId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface bindClauseToStatute extends ActionDefinition<bindClauseToStatute.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'bindClauseToStatute';
    description: 'Establishes the legal provenance link between a reusable clause and the actual public statute it rests on.';
    displayName: 'Bind Clause to Statute';
    modifiedEntities: {
      Clause: {
        created: true;
        modified: false;
      };
    };
    parameters: bindClauseToStatute.ParamsDefinition;
    rid: 'ri.action.bind-clause-to-statute';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'bind-clause-to-statute';

    signatures: bindClauseToStatute.Signatures;
  };
  apiName: 'bindClauseToStatute';
  type: 'action';
  unsanitizedApiName: 'bind-clause-to-statute';
  osdkMetadata: typeof $osdkMetadata;
}

export const bindClauseToStatute: bindClauseToStatute = {
  apiName: 'bindClauseToStatute',
  type: 'action',
  unsanitizedApiName: 'bind-clause-to-statute',
  osdkMetadata: $osdkMetadata,
};
