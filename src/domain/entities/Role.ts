/**
 * Enum representing possible application roles.
 */
export enum Role {
  /** API server role */
  API = 'api',
  /** Worker process role */
  WORKER = 'worker',
  /** Handler process role */
  HANDLER = 'handler',
  /** Job process role */
  JOB = 'job',
}
