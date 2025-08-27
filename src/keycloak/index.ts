// Exportaciones principales de Keycloak
export { default as KeycloakProvider, keycloak } from './KeycloakProvider';
export { default as ProtectedRoute } from './ProtectedRoute';
export { default as useKeycloak } from './useKeycloak';
export { default as keycloakConfig, keycloakInitOptions } from './keycloakConfig';
export { useKeycloakEvents, useKeycloakSession, KeycloakEventType } from './useKeycloakEvents';
export { default as KeycloakEventHandler } from './KeycloakEventHandler';

// Tipos útiles que pueden ser necesarios
export type { KeycloakConfig, KeycloakInitOptions } from 'keycloak-js';
