import { KeycloakConfig } from 'keycloak-js';

const keycloakConfig: KeycloakConfig = {
  url: 'http://login-dev.libey.com.pe/auth',
  realm: 'libey',
  clientId: 'libey-client'
};

// Opciones de inicialización de Keycloak 
export const keycloakInitOptions = {
  onLoad: 'check-sso', 
  checkLoginIframe: false,  
};

export default keycloakConfig;