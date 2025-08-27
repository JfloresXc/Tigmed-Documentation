import { useEffect, useCallback } from 'react';
import { useKeycloak } from '@react-keycloak/web';

// Tipos de eventos de Keycloak (equivalente a KeycloakEventType de Angular)
export enum KeycloakEventType {
  OnAuthSuccess = 'onAuthSuccess',
  OnAuthError = 'onAuthError',
  OnAuthRefreshSuccess = 'onAuthRefreshSuccess',
  OnAuthRefreshError = 'onAuthRefreshError',
  OnAuthLogout = 'onAuthLogout',
  OnTokenExpired = 'onTokenExpired',
  OnReady = 'onReady'
}

// Tipo para el callback de eventos
type KeycloakEventCallback = (eventType: KeycloakEventType, error?: any) => void;

// Hook personalizado para suscribirse a eventos de Keycloak (similar a Angular)
export const useKeycloakEvents = (callback: KeycloakEventCallback) => {
  const { keycloak } = useKeycloak();

  const handleEvent = useCallback((eventType: KeycloakEventType, error?: any) => {
    callback(eventType, error);
  }, [callback]);

  useEffect(() => {
    if (!keycloak) return;

    // Suscribirse a eventos de Keycloak
    const onAuthSuccess = () => handleEvent(KeycloakEventType.OnAuthSuccess);
    const onAuthError = (error: any) => handleEvent(KeycloakEventType.OnAuthError, error);
    const onAuthRefreshSuccess = () => handleEvent(KeycloakEventType.OnAuthRefreshSuccess);
    const onAuthLogout = () => handleEvent(KeycloakEventType.OnAuthLogout);
    const onTokenExpired = () => handleEvent(KeycloakEventType.OnTokenExpired);
    const onReady = (authenticated: boolean) => handleEvent(KeycloakEventType.OnReady, { authenticated });

    // Registrar event listeners
    keycloak.onAuthSuccess = onAuthSuccess;
    keycloak.onAuthError = onAuthError;
    keycloak.onAuthRefreshSuccess = onAuthRefreshSuccess;
    keycloak.onAuthLogout = onAuthLogout;
    keycloak.onTokenExpired = onTokenExpired;
    keycloak.onReady = onReady;

    // Cleanup function
    return () => {
      keycloak.onAuthSuccess = undefined;
      keycloak.onAuthError = undefined;
      keycloak.onAuthRefreshSuccess = undefined;
      keycloak.onAuthRefreshError = undefined;
      keycloak.onAuthLogout = undefined;
      keycloak.onTokenExpired = undefined;
      keycloak.onReady = undefined;
    };
  }, [keycloak, handleEvent]);

  return { keycloak };
};

// Hook para obtener información de sesión (equivalente a InstanceKeycloakService)
export const useKeycloakSession = () => {
  const { keycloak, initialized } = useKeycloak();

  const getUserData = useCallback(() => {
    if (!keycloak?.authenticated || !keycloak.idTokenParsed) {
      return null;
    }

    return {
      userCode: keycloak.idTokenParsed.preferred_username || 'ADMIN',
      name: keycloak.idTokenParsed.name || 'Administrador',
      email: keycloak.idTokenParsed.email,
      authenticated: keycloak.authenticated,
      sessionState: keycloak.idTokenParsed.session_state,
      roles: keycloak.realmAccess?.roles || [],
      token: keycloak.token,
      refreshToken: keycloak.refreshToken
    };
  }, [keycloak]);

  const clearSession = useCallback(() => {
    localStorage.clear();
    sessionStorage.clear();
    keycloak?.login();
  }, [keycloak]);

  const isTokenExpired = useCallback(() => {
    return keycloak?.isTokenExpired() || false;
  }, [keycloak]);

  const updateToken = useCallback(async (minValidity: number = 30) => {
    try {
      const refreshed = await keycloak?.updateToken(minValidity);
      return refreshed;
    } catch (error) {
      console.error('Error updating token:', error);
      clearSession();
      return false;
    }
  }, [keycloak, clearSession]);

  return {
    keycloak,
    initialized,
    getUserData,
    clearSession,
    isTokenExpired,
    updateToken,
    authenticated: keycloak?.authenticated || false
  };
};