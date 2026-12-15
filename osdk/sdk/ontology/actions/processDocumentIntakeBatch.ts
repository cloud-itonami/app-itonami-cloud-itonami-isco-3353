import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace processDocumentIntakeBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchTimestamp: {
      displayName: 'BatchTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    documentCount: {
      displayName: 'DocumentCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isBatchComplete: {
      displayName: 'IsBatchComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    processingStatus: {
      displayName: 'ProcessingStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    routingErrors: {
      displayName: 'RoutingErrors';
      multiplicity: false;
      nullable: true;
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
   * Initiates processing of a document intake batch, routing documents to appropriate application records for logistics coordination.
   */
  export interface Params {
    readonly batchTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly documentCount: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isBatchComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly processingStatus: ActionParam.PrimitiveType<'string'>;

    readonly routingErrors?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates processing of a document intake batch, routing documents to appropriate application records for logistics coordination.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: processDocumentIntakeBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<processDocumentIntakeBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates processing of a document intake batch, routing documents to appropriate application records for logistics coordination.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} batchTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} documentCount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isBatchComplete]
 * @param {ActionParam.PrimitiveType<"string">} processingStatus
 * @param {ActionParam.PrimitiveType<"integer">} [routingErrors]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface processDocumentIntakeBatch extends ActionDefinition<processDocumentIntakeBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'processDocumentIntakeBatch';
    description: 'Initiates processing of a document intake batch, routing documents to appropriate application records for logistics coordination.';
    displayName: 'Process Document Intake Batch';
    modifiedEntities: {
      DocumentIntakeBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: processDocumentIntakeBatch.ParamsDefinition;
    rid: 'ri.action.process-document-intake-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'process-document-intake-batch';

    signatures: processDocumentIntakeBatch.Signatures;
  };
  apiName: 'processDocumentIntakeBatch';
  type: 'action';
  unsanitizedApiName: 'process-document-intake-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const processDocumentIntakeBatch: processDocumentIntakeBatch = {
  apiName: 'processDocumentIntakeBatch',
  type: 'action',
  unsanitizedApiName: 'process-document-intake-batch',
  osdkMetadata: $osdkMetadata,
};
