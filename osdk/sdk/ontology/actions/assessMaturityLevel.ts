import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assessMaturityLevel {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adrIdentifier: {
      displayName: 'AdrIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    assessedAt: {
      displayName: 'AssessedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentLevel: {
      displayName: 'CurrentLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isPromotable: {
      displayName: 'IsPromotable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    maturityRecordId: {
      displayName: 'MaturityRecordId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetLevel: {
      displayName: 'TargetLevel';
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
   * Evaluates and records the current maturity level of a template or commons artifact against ADR criteria.
   */
  export interface Params {
    readonly adrIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly assessedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentLevel: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPromotable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly maturityRecordId: ActionParam.PrimitiveType<'string'>;

    readonly targetLevel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluates and records the current maturity level of a template or commons artifact against ADR criteria.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assessMaturityLevel.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assessMaturityLevel.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Evaluates and records the current maturity level of a template or commons artifact against ADR criteria.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} adrIdentifier
 * @param {ActionParam.PrimitiveType<"timestamp">} [assessedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currentLevel
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPromotable]
 * @param {ActionParam.PrimitiveType<"string">} maturityRecordId
 * @param {ActionParam.PrimitiveType<"string">} targetLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assessMaturityLevel extends ActionDefinition<assessMaturityLevel.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assessMaturityLevel';
    description: 'Evaluates and records the current maturity level of a template or commons artifact against ADR criteria.';
    displayName: 'Assess Maturity Level';
    modifiedEntities: {
      MaturityRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: assessMaturityLevel.ParamsDefinition;
    rid: 'ri.action.assess-maturity-level';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assess-maturity-level';

    signatures: assessMaturityLevel.Signatures;
  };
  apiName: 'assessMaturityLevel';
  type: 'action';
  unsanitizedApiName: 'assess-maturity-level';
  osdkMetadata: typeof $osdkMetadata;
}

export const assessMaturityLevel: assessMaturityLevel = {
  apiName: 'assessMaturityLevel',
  type: 'action',
  unsanitizedApiName: 'assess-maturity-level',
  osdkMetadata: $osdkMetadata,
};
