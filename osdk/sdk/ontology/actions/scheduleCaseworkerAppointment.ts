import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleCaseworkerAppointment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appointmentType: {
      displayName: 'AppointmentType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    caseworkerId: {
      displayName: 'CaseworkerId';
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
    durationMinutes: {
      displayName: 'DurationMinutes';
      multiplicity: false;
      nullable: true;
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
    isConfirmed: {
      displayName: 'IsConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    scheduledTime: {
      displayName: 'ScheduledTime';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Schedules a new caseworker appointment for documentation review or logistics coordination purposes.
   */
  export interface Params {
    readonly appointmentType: ActionParam.PrimitiveType<'string'>;

    readonly caseworkerId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly durationMinutes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly scheduledTime: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Schedules a new caseworker appointment for documentation review or logistics coordination purposes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleCaseworkerAppointment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleCaseworkerAppointment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Schedules a new caseworker appointment for documentation review or logistics coordination purposes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} appointmentType
 * @param {ActionParam.PrimitiveType<"string">} caseworkerId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [durationMinutes]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConfirmed]
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledTime
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleCaseworkerAppointment extends ActionDefinition<scheduleCaseworkerAppointment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleCaseworkerAppointment';
    description: 'Schedules a new caseworker appointment for documentation review or logistics coordination purposes.';
    displayName: 'Schedule Caseworker Appointment';
    modifiedEntities: {
      CaseworkerAppointment: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleCaseworkerAppointment.ParamsDefinition;
    rid: 'ri.action.schedule-caseworker-appointment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-caseworker-appointment';

    signatures: scheduleCaseworkerAppointment.Signatures;
  };
  apiName: 'scheduleCaseworkerAppointment';
  type: 'action';
  unsanitizedApiName: 'schedule-caseworker-appointment';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleCaseworkerAppointment: scheduleCaseworkerAppointment = {
  apiName: 'scheduleCaseworkerAppointment',
  type: 'action',
  unsanitizedApiName: 'schedule-caseworker-appointment',
  osdkMetadata: $osdkMetadata,
};
