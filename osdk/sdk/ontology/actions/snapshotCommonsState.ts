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
    isImmutable: {
      displayName: 'IsImmutable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    snapshotCid: {
      displayName: 'SnapshotCid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    snapshotId: {
      displayName: 'SnapshotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    snapshotTimestamp: {
      displayName: 'SnapshotTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Takes a content-addressed snapshot of the current template commons for reproducible fetch and verification.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isImmutable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly snapshotCid: ActionParam.PrimitiveType<'string'>;

    readonly snapshotId: ActionParam.PrimitiveType<'string'>;

    readonly snapshotTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly templateCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Takes a content-addressed snapshot of the current template commons for reproducible fetch and verification.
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
 * Takes a content-addressed snapshot of the current template commons for reproducible fetch and verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isImmutable]
 * @param {ActionParam.PrimitiveType<"string">} snapshotCid
 * @param {ActionParam.PrimitiveType<"string">} snapshotId
 * @param {ActionParam.PrimitiveType<"timestamp">} snapshotTimestamp
 * @param {ActionParam.PrimitiveType<"integer">} templateCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface snapshotCommonsState extends ActionDefinition<snapshotCommonsState.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'snapshotCommonsState';
    description: 'Takes a content-addressed snapshot of the current template commons for reproducible fetch and verification.';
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
