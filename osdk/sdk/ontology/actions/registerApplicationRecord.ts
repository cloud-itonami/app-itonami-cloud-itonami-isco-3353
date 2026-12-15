import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerApplicationRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    applicantReference: {
      displayName: 'ApplicantReference';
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
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isFlaggedForFollowUp: {
      displayName: 'IsFlaggedForFollowUp';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    logisticsStatus: {
      displayName: 'LogisticsStatus';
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
   * Creates a new benefits application record for documentation and logistics coordination. Does not evaluate eligibility or make any benefit decision.
   */
  export interface Params {
    readonly applicantReference: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly documentCount: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly isFlaggedForFollowUp?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly logisticsStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new benefits application record for documentation and logistics coordination. Does not evaluate eligibility or make any benefit decision.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerApplicationRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerApplicationRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new benefits application record for documentation and logistics coordination. Does not evaluate eligibility or make any benefit decision.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} applicantReference
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} documentCount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} intakeTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} [isFlaggedForFollowUp]
 * @param {ActionParam.PrimitiveType<"string">} [logisticsStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerApplicationRecord extends ActionDefinition<registerApplicationRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerApplicationRecord';
    description: 'Creates a new benefits application record for documentation and logistics coordination. Does not evaluate eligibility or make any benefit decision.';
    displayName: 'Register Application Record';
    modifiedEntities: {
      BenefitsApplicationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerApplicationRecord.ParamsDefinition;
    rid: 'ri.action.register-application-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-application-record';

    signatures: registerApplicationRecord.Signatures;
  };
  apiName: 'registerApplicationRecord';
  type: 'action';
  unsanitizedApiName: 'register-application-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerApplicationRecord: registerApplicationRecord = {
  apiName: 'registerApplicationRecord',
  type: 'action',
  unsanitizedApiName: 'register-application-record',
  osdkMetadata: $osdkMetadata,
};
