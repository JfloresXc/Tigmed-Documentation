import React, { useEffect } from 'react';
import { useKeycloakEvents, useKeycloakSession, KeycloakEventType } from './useKeycloakEvents';

// Componente que maneja eventos de Keycloak (equivalente a app.component.ts de Angular)
const KeycloakEventHandler: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { getUserData, clearSession } = useKeycloakSession();

  // Suscribirse a eventos de Keycloak (equivalente a keycloak.keycloakEvents$.subscribe)
  useKeycloakEvents((eventType, error) => {
    console.log('Keycloak Event Handler:', eventType, error);

    switch (eventType) {
      case KeycloakEventType.OnAuthLogout:
        console.log('OnAuthLogout - Limpiando sesión');
        clearSession();
        break;

      case KeycloakEventType.OnAuthSuccess:
        console.log('OnAuthSuccess - Verificando session_state');
        
        const userData = getUserData();
        if (userData) {
          const storedSessionState = localStorage.getItem('session_state');
          const currentSessionState = userData.sessionState;

          if (!storedSessionState) {
            // Primera vez - guardar session_state
            if (currentSessionState) {
              localStorage.setItem('session_state', currentSessionState);
              console.log('Session state guardado:', currentSessionState);
            }
          } else {
            // Verificar si el session_state cambió
            if (currentSessionState && currentSessionState !== storedSessionState) {
              console.log('Session state cambió - limpiando sesión');
              clearSession();
            } else if (currentSessionState) {
              // Actualizar session_state
              localStorage.setItem('session_state', currentSessionState);
            }
          }

          // Guardar datos de usuario en sessionStorage (para compatibilidad con single-spa-entry-simple.js)
          const userDataForStorage = {
            user: {
              userCode: userData.userCode,
              name: userData.name,
              email: userData.email,
              authenticated: userData.authenticated,
              sessionState: userData.sessionState,
              roles: userData.roles
            },
            menu: [
              { url: 'http://localhost:4213/', name: 'Documentación' },
              { url: 'http://localhost:4204/', name: 'Citas' }
            ]
          };
          sessionStorage.setItem('auth-user', JSON.stringify(userDataForStorage));
        }
        break;

      case KeycloakEventType.OnAuthError:
        console.error('OnAuthError:', error);
        clearSession();
        break;

      case KeycloakEventType.OnTokenExpired:
        console.log('OnTokenExpired - Token expirado');
        // El token se renovará automáticamente o se redirigirá al login
        break;

      case KeycloakEventType.OnReady:
        console.log('OnReady - Keycloak inicializado:', error?.authenticated);
        break;

      default:
        console.log('Evento no manejado:', eventType);
    }
  });

  // Efecto para simular el comportamiento de Angular app.component.ts
  useEffect(() => {
    console.log('KeycloakEventHandler montado - equivalente a ngOnInit');
    
    // Simular el dispatch de eventos personalizados (como en Angular)
    const dispatchKeycloakEvent = (userData: any) => {
      const event = new CustomEvent('eventKeycloack', {
        detail: {
          keycLoakService: null, // En React no necesitamos el servicio
          userData: userData
        }
      });
      window.dispatchEvent(event);
    };

    // Escuchar solicitudes de autenticación (como en Angular)
    const handleCallKeycloak = (event: any) => {
      console.log('Solicitud de Keycloak recibida:', event.detail);
      const userData = getUserData();
      if (userData) {
        dispatchKeycloakEvent({
          user: {
            userCode: userData.userCode,
            name: userData.name,
            authenticated: userData.authenticated,
            sessionState: userData.sessionState
          }
        });
      }
    };

    window.addEventListener('callKeycloack', handleCallKeycloak);

    return () => {
      window.removeEventListener('callKeycloack', handleCallKeycloak);
      console.log('KeycloakEventHandler desmontado - equivalente a ngOnDestroy');
    };
  }, [getUserData]);

  return <>{children}</>;
};

export default KeycloakEventHandler;