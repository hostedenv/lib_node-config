/**
 * Node Config - A clean architecture Config library for Node.js
 *
 * This library provides a clean, simple API for creating HTTP servers in Node.js applications
 * using Fastify under the hood. It follows clean architecture principles and interface segregation.
 */

// Domain types
export { Role } from './domain/entities/Role';
export { Environment } from './domain/entities/Environment';

// Core interfaces
export { IConfiguration } from './domain/interfaces/IConfiguration';

// Concrete implementations (for advanced usage)
export { EnvConfiguration } from './infrastructure/configuration/EnvConfiguration';
