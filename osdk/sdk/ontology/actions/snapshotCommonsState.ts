import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace snapshotCommonsState {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    clauseCount: {
      displayName: 'ClauseCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    snapshotCid: {
      displayName: 'SnapshotCid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    snapshottedAt: {
      displayName: 'SnapshottedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    statuteCitationCount: {
      displayName: 'StatuteCitationCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    templateCount: {
      displayName: 'TemplateCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Takes a content-addressed snapshot of the full commons state including all templates, clauses, and statute citations, producing a reproducible publication artifact.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly clauseCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly snapshotCid: ActionParam.PrimitiveType<'string'>;

    readonly snapshottedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly statuteCitationCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly templateCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Takes a content-addressed snapshot of the full commons state including all templates, clauses, and statute citations, producing a reproducible publication artifact.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: snapshotCommonsState.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<snapshotCommonsState.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Takes a content-addressed snapshot of the full commons state including all templates, clauses, and statute citations, producing a reproducible publication artifact.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"integer">} clauseCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublished]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} snapshotCid
 * @param {ActionParam.PrimitiveType<"timestamp">} [snapshottedAt]
 * @param {ActionParam.PrimitiveType<"integer">} [statuteCitationCount]
 * @param {ActionParam.PrimitiveType<"integer">} templateCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface snapshotCommonsState extends ActionDefinition<snapshotCommonsState.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'snapshotCommonsState';
    description: 'Takes a content-addressed snapshot of the full commons state including all templates, clauses, and statute citations, producing a reproducible publication artifact.';
    displayName: 'Snapshot Commons State';
    modifiedEntities: {
      PublicationSnapshot: {
        created: true;
        modified: false;
      };
    };
    parameters: snapshotCommonsState.ParamsDefinition;
    rid: 'ri.action.snapshot-commons-state';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'snapshot-commons-state';

    signatures: snapshotCommonsState.Signatures;
  };
  apiName: 'snapshotCommonsState';
  type: 'action';
  unsanitizedApiName: 'snapshot-commons-state';
  osdkMetadata: typeof $osdkMetadata;
}

export const snapshotCommonsState: snapshotCommonsState = {
  apiName: 'snapshotCommonsState',
  type: 'action',
  unsanitizedApiName: 'snapshot-commons-state',
  osdkMetadata: $osdkMetadata,
};
