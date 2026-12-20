import dotenv from 'dotenv';
import { LogLevel } from '@hostedenv/lib_node-logger';

import { Role } from '../../domain/entities/Role';
import { Environment } from '../../domain/entities/Environment';
import { IConfiguration } from '../../domain/interfaces/IConfiguration';

type ConfigValue = { [key: string]: string };

/**
 * EnvConfiguration loads and provides application configuration from environment variables.
 * Implements the IConfiguration interface.
 */
export class EnvConfiguration implements IConfiguration {
  private loaded = false;
  private readonly configs: ConfigValue = {};

  /**
   * Creates a new EnvConfiguration and loads environment variables using dotenv.
   */
  constructor() {
    dotenv.config({ quiet: true });
    this.configs = {
      APP_NAME: '',
      APP_VERSION: '',
      APP_ROLE: '',
      NODE_ENV: 'local',
      LOG_LEVEL: 'info',
    };
  }

  /**
   * Returns the application name from the configuration.
   * @throws {Error} If configuration is not loaded or APP_NAME is missing.
   */
  public appName(): string {
    this.ensureLoaded();
    const appName = this.configs['APP_NAME'];
    if (!appName) {
      throw new Error('REQUIRED_ENV_MISSING: APP_NAME');
    }
    return appName;
  }

  /**
   * Returns the application version from configuration.
   * @throws {Error} If configuration is not loaded or APP_VERSION is missing.
   */
  public appVersion(): string {
    this.ensureLoaded();
    const appVersion = this.configs['APP_VERSION'];
    if (!appVersion) {
      throw new Error('REQUIRED_ENV_MISSING: APP_VERSION');
    }
    return appVersion;
  }

  /**
   * Returns the application role.
   * @throws {Error} If configuration is not loaded or APP_ROLE is missing/invalid.
   */
  public role(): Role {
    this.ensureLoaded();
    switch (this.configs['APP_ROLE']) {
      case 'api': {
        return Role.API;
      }
      case 'worker': {
        return Role.WORKER;
      }
      case 'handler': {
        return Role.HANDLER;
      }
      case 'job': {
        return Role.JOB;
      }
      default: {
        throw new Error('INVALID_REQUIRED_ENV: APP_ROLE');
      }
    }
  }

  /**
   * Returns the log level.
   * @throws {Error} If configuration is not loaded or LOG_LEVEL is missing/invalid.
   */
  public logLevel(): LogLevel {
    this.ensureLoaded();
    switch (this.configs['LOG_LEVEL']) {
      case 'trace': {
        return LogLevel.TRACE;
      }
      case 'debug': {
        return LogLevel.DEBUG;
      }
      case 'info': {
        return LogLevel.INFO;
      }
      case 'warn': {
        return LogLevel.WARN;
      }
      case 'error': {
        return LogLevel.ERROR;
      }
      case 'fatal': {
        return LogLevel.FATAL;
      }
      default: {
        throw new Error('INVALID_REQUIRED_ENV: LOG_LEVEL');
      }
    }
  }

  /**
   * Returns the current environment.
   * @throws {Error} If configuration is not loaded or NODE_ENV is missing/invalid.
   */
  public environment(): Environment {
    this.ensureLoaded();

    switch (this.configs['NODE_ENV']) {
      case 'local': {
        return Environment.LOCAL;
      }
      case 'development': {
        return Environment.DEVELOPMENT;
      }
      case 'staging': {
        return Environment.STAGING;
      }
      case 'sandbox': {
        return Environment.SANDBOX;
      }
      case 'production': {
        return Environment.PRODUCTION;
      }
      default: {
        throw new Error('INVALID_REQUIRED_ENV: NODE_ENV');
      }
    }
  }

  /**
   * Registers a new key to be loaded from the environment.
   * @param key The environment variable key.
   * @returns The EnvConfiguration instance (for chaining).
   */
  public withValue(key: string): IConfiguration {
    this.configs[key] = '';
    return this;
  }

  /**
   * Returns true if the environment is local.
   */
  public isLocal(): boolean {
    return this.isEnv(Environment.LOCAL);
  }

  /**
   * Returns true if the environment is development.
   */
  public isDevelopment(): boolean {
    return this.isEnv(Environment.DEVELOPMENT);
  }

  /**
   * Returns true if the environment is staging.
   */
  public isStaging(): boolean {
    return this.isEnv(Environment.STAGING);
  }

  /**
   * Returns true if the environment is sandbox.
   */
  public isSandbox(): boolean {
    return this.isEnv(Environment.SANDBOX);
  }

  /**
   * Returns true if the environment is production.
   */
  public isProduction(): boolean {
    return this.isEnv(Environment.PRODUCTION);
  }

  /**
   * Returns the value of the given key as a string.
   * @param key The environment variable key.
   * @throws {Error} If configuration is not loaded or the key is missing.
   */
  public getString(key: string): string {
    this.ensureLoaded();
    const value = this.configs[key];
    if (value === undefined || value === '') {
      throw new Error(`REQUIRED_ENV_MISSING: ${key}`);
    }
    return value;
  }

  /**
   * Returns the value of the given key as a number.
   * @param key The environment variable key.
   * @throws {Error} If configuration is not loaded, the key is missing, or the value is not a number.
   */
  public getNumber(key: string): number {
    const num = Number(this.getString(key));
    if (isNaN(num)) {
      throw new Error(`ENV_VALUE_NOT_A_NUMBER: ${key}`);
    }
    return num;
  }

  /**
   * Returns the value of the given key as a boolean.
   * @param key The environment variable key.
   * @throws {Error} If configuration is not loaded, the key is missing, or the value is not a boolean.
   */
  public getBoolean(key: string): boolean {
    const strValue = this.getString(key).toLowerCase();
    if (strValue === 'true' || strValue === '1') {
      return true;
    }
    if (strValue === 'false' || strValue === '0') {
      return false;
    }
    throw new Error(`ENV_VALUE_NOT_A_BOOLEAN: ${key}`);
  }

  /**
   * Loads all registered configuration values from the environment.
   * @returns The EnvConfiguration instance (for chaining).
   * @throws {Error} If missing required env values.
   */
  public load(): IConfiguration {
    this.loaded = true;
    for (const key of Object.keys(this.configs)) {
      const envValue = process.env[key] ?? process.env[`AWS_SECRETS_${key}`];
      if (envValue !== undefined && envValue !== '') {
        this.configs[key] = envValue;
      } else if (this.configs[key]) {
        continue;
      } else {
        throw new Error(`MISSING_REQUIRED_ENV: ${key}`);
      }
    }
    return this;
  }

  private ensureLoaded(): void {
    if (!this.loaded) {
      throw new Error('ENV_CONFIGURATION_NOT_LOADED');
    }
  }

  private isEnv(env: Environment): boolean {
    this.ensureLoaded();
    return this.environment() === env;
  }
}
