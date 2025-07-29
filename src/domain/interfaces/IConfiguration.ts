import { LogLevel } from '@hostedenv/lib_node-logger';

import { Role } from '../entities/Role';
import { Environment } from '../entities/Environment';

/**
 * Interface for application configuration providers.
 */
export interface IConfiguration {
  /**
   * Returns the application name from configuration.
   */
  appName(): string;
  /**
   * Returns the application version from configuration.
   */
  appVersion(): string;
  /**
   * Returns the application role (see Role enum).
   */
  role(): Role;
  /**
   * Returns the log level (see LogLevel enum).
   */
  logLevel(): LogLevel;
  /**
   * Returns the current environment (see Environment enum).
   */
  environment(): Environment;
  /**
   * Returns true if the environment is local.
   */
  isLocal(): boolean;
  /**
   * Returns true if the environment is development.
   */
  isDevelopment(): boolean;
  /**
   * Returns true if the environment is staging.
   */
  isStaging(): boolean;
  /**
   * Returns true if the environment is sandbox.
   */
  isSandbox(): boolean;
  /**
   * Returns true if the environment is production.
   */
  isProduction(): boolean;
  /**
   * Returns the value of the given key as a string.
   * @param key The environment variable key.
   */
  getString(key: string): string;
  /**
   * Returns the value of the given key as a number.
   * @param key The environment variable key.
   */
  getNumber(key: string): number;
  /**
   * Returns the value of the given key as a boolean.
   * @param key The environment variable key.
   */
  getBoolean(key: string): boolean;
  /**
   * Registers a new key to be loaded from the environment.
   * @param key The environment variable key.
   */
  withValue(key: string): IConfiguration;
  /**
   * Loads all registered configuration values from the environment.
   */
  load(): IConfiguration;
}
