# Project Documentation

## Overview

This library provides a robust, type-safe configuration system for Node.js applications, supporting environment-based configuration, role management, and type-safe access to environment variables.

---

## Public API

### 1. `IConfiguration` Interface

Located at: `src/domain/interfaces/IConfiguration.ts`

Defines the contract for configuration providers.

#### Methods

- **AppName(): string**  
  Returns the application name from configuration.

- **AppVersion(): string**  
  Returns the application version from configuration.

- **Role(): Role**  
  Returns the application role (see `Role` enum).

- **LogLevel(): LogLevel**  
  Returns the log level (see your logger's `LogLevel` enum).

- **Environment(): Environment**  
  Returns the current environment (see `Environment` enum).

- **IsLocal(): boolean**  
  Returns `true` if the environment is `local`.

- **IsDevelopment(): boolean**  
  Returns `true` if the environment is `development`.

- **IsStaging(): boolean**  
  Returns `true` if the environment is `staging`.

- **IsSandbox(): boolean**  
  Returns `true` if the environment is `sandbox`.

- **IsProduction(): boolean**  
  Returns `true` if the environment is `production`.

- **GetString(key: string): string**  
  Returns the value of the given key as a string.

- **GetNumber(key: string): number**  
  Returns the value of the given key as a number.

- **GetBoolean(key: string): boolean**  
  Returns the value of the given key as a boolean.

- **WithValue(key: string): IConfiguration**  
  Registers a new key to be loaded from the environment.

- **Load(): IConfiguration**  
  Loads all registered configuration values from the environment.

---

### 2. `Role` Enum

Located at: `src/domain/entities/Role.ts`

Represents the possible roles for the application.

```typescript
export enum Role {
  API = 'api',
  WORKER = 'worker',
  HANDLER = 'handler',
  JOB = 'job',
}
```

---

### 3. `Environment` Enum

Located at: `src/domain/entities/Environment.ts`

Represents the possible environments for the application.

```typescript
export enum Environment {
  LOCAL = 'local',
  DEVELOPMENT = 'development',
  STAGING = 'staging',
  SANDBOX = 'sandbox',
  PRODUCTION = 'production',
}
```

---

### 4. `EnvConfiguration` Class

Located at: `src/infrastructure/configuration/EnvConfiguration.ts`

A concrete implementation of `IConfiguration` that loads configuration from environment variables (using `dotenv`).

#### Constructor

```typescript
constructor()
```
- Loads environment variables using `dotenv`.

#### Example Usage

```typescript
import { EnvConfiguration } from './src/infrastructure/configuration/EnvConfiguration';
import { Role } from './src/domain/entities/Role';
import { Environment } from './src/domain/entities/Environment';

const config = new EnvConfiguration()
  .WithValue('APP_NAME')
  .WithValue('APP_VERSION')
  .WithValue('APP_ROLE')
  .WithValue('NODE_ENV')
  .Load();

console.log('App Name:', config.AppName());
console.log('App Version:', config.AppVersion());
console.log('Role:', config.Role());
console.log('Environment:', config.Environment());
console.log('Is Production?', config.IsProduction());
console.log('Log Level:', config.LogLevel());
console.log('Custom String:', config.GetString('MY_CUSTOM_KEY'));
console.log('Custom Number:', config.GetNumber('MY_NUMBER_KEY'));
console.log('Custom Boolean:', config.GetBoolean('MY_BOOL_KEY'));
```

#### Error Handling

- Throws `ENV_CONFIGURATION_NOT_LOADED` if you access values before calling `Load()`.
- Throws `REQUIRED_ENV_MISSING: <KEY>` if a required key is missing.
- Throws `INVALID_REQUIRED_ENV: <KEY>` if a value is invalid for enums.
- Throws `ENV_VALUE_NOT_A_NUMBER` or `ENV_VALUE_NOT_A_BOOLEAN` for type errors.

---

## Example `.env` File

```
APP_NAME=MyApp
APP_VERSION=1.0.0
APP_ROLE=api
NODE_ENV=production
LOG_LEVEL=info
MY_CUSTOM_KEY=hello
MY_NUMBER_KEY=42
MY_BOOL_KEY=true
```

---

## Best Practices

- Always call `.Load()` after registering all required keys with `.WithValue()`.
- Use the enum types (`Role`, `Environment`) for type safety.
- Handle exceptions for missing or invalid environment variables. 