import { useKeycloak as useReactKeycloak } from '@react-keycloak/web';
import { KeycloakInstance } from 'keycloak-js';

// Hook personalizado que extiende el hook de @react-keycloak/web
// con funcionalidades específicas del proyecto
export const useKeycloak = () => {
  const { keycloak, initialized } = useReactKeycloak<KeycloakInstance>();

  // Función para obtener el token de autorización
  const getAuthorizationHeader = () => {
    if (keycloak?.token) {
      return `Bearer ${keycloak.token}`;
    }
    return null;
  };

  // Función para obtener información del usuario
  const getUserInfo = () => {
    if (keycloak?.tokenParsed) {
      return {
        username: keycloak.tokenParsed.preferred_username,
        email: keycloak.tokenParsed.email,
        firstName: keycloak.tokenParsed.given_name,
        lastName: keycloak.tokenParsed.family_name,
        roles: keycloak.tokenParsed.realm_access?.roles || [],
        // Información adicional que puede estar en el token
        sessionState: keycloak.tokenParsed.session_state,
        sub: keycloak.tokenParsed.sub
      };
    }
    return null;
  };

  // Función para verificar si el usuario tiene un rol específico
  const hasRole = (role: string): boolean => {
    return keycloak?.hasRealmRole(role) || false;
  };

  // Función para verificar si el usuario está autenticado
  const isAuthenticated = (): boolean => {
    return keycloak?.authenticated || false;
  };

  // Función para hacer login
  const login = () => {
    keycloak?.login();
  };

  // Función para hacer logout
  const logout = () => {
    keycloak?.logout();
  };

  // Función para actualizar el token
  const updateToken = (minValidity: number = 30) => {
    return keycloak?.updateToken(minValidity);
  };

  // Función para verificar si el token está expirado
  const isTokenExpired = (): boolean => {
    return keycloak?.isTokenExpired() || false;
  };

  return {
    keycloak,
    initialized,
    isAuthenticated: isAuthenticated(),
    userInfo: getUserInfo(),
    authorizationHeader: getAuthorizationHeader(),
    hasRole,
    login,
    logout,
    updateToken,
    isTokenExpired: isTokenExpired()
  };
};

export default useKeycloak;