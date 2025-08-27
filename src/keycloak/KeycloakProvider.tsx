import React, { ReactNode, useEffect } from 'react';
import { ReactKeycloakProvider } from '@react-keycloak/web';
import Keycloak from 'keycloak-js';
import keycloakConfig, { keycloakInitOptions } from './keycloakConfig';
import { useKeycloakEvents, KeycloakEventType } from './useKeycloakEvents';

// Crear instancia de Keycloak
const keycloak = new Keycloak(keycloakConfig);

interface KeycloakProviderProps {
  children: ReactNode;
}

// Componente interno que maneja la comunicación con el contenedor (patrón Angular)
const KeycloakAutoListener: React.FC = () => {
  const [callbackResponseKeyCloak, setCallbackResponseKeyCloak] = React.useState(false);
  
  const clearSession = () => {
    localStorage.clear();
    sessionStorage.clear();
    keycloak.login();
  };

  const clearStorage = () => {
    localStorage.clear();
    sessionStorage.clear();
  };

  // Implementar el mismo patrón que Angular app.component.ts
  React.useEffect(() => {
    let count = 0;
    
    // Función para solicitar Keycloak al contenedor (como Angular)
    const callKeycloakInstance = () => {
      const event = new CustomEvent('callKeycloack', {
        detail: { callKeycloack: true }
      });
      window.dispatchEvent(event);
    };
    
    // Configurar listener para eventos del contenedor (como Angular)
    const setKeycloakInstance = () => {
      const handleEvent = (event: any) => {
        console.log('📡 Evento recibido del contenedor:', event.detail);
        setCallbackResponseKeyCloak(true);
        
        // Procesar datos de usuario del contenedor
        if (event.detail && event.detail.userData) {
          const userData = event.detail.userData;
          sessionStorage.setItem('auth-user', JSON.stringify(userData));
          console.log('✅ Datos de usuario guardados desde contenedor');
        }
      };
      
      window.addEventListener('eventKeycloack', handleEvent);
      return () => window.removeEventListener('eventKeycloack', handleEvent);
    };
    
    // Configurar listener
    const cleanup = setKeycloakInstance();
    
    // Implementar el mismo patrón de timeout que Angular (máximo 2 intentos)
    const interval = setInterval(() => {
      if (callbackResponseKeyCloak || count >= 2) {
        clearInterval(interval);
      } else {
        callKeycloakInstance();
      }
      count++;
    }, 1000);
    
    return () => {
      clearInterval(interval);
      cleanup();
    };
  }, [callbackResponseKeyCloak]);

  // Manejar eventos de Keycloak locales (siguiendo patrón keycloakFunction.ts)
  useKeycloakEvents((eventType, error) => {
    console.log('🔐 Keycloak Local Event:', eventType, error);
    
    switch (eventType) {
      case KeycloakEventType.OnAuthLogout:
        console.log('🚪 Logout - limpiando sesión');
        clearSession();
        break;
        
      case KeycloakEventType.OnAuthSuccess:
        console.log('✅ Auth Success - verificando session_state');
        
        const storedSessionState = localStorage.getItem('session_state');
        const currentSessionState = keycloak.idTokenParsed?.session_state;
        
        if (!storedSessionState) {
          if (currentSessionState) {
            localStorage.setItem('session_state', currentSessionState);
            console.log('📝 Session state guardado:', currentSessionState);
          }
        } else {
          if (currentSessionState && currentSessionState !== storedSessionState) {
            console.log('⚠️ Session state cambió - limpiando sesión');
            clearSession();
          } else if (currentSessionState) {
            localStorage.setItem('session_state', currentSessionState);
          }
        }
        break;
        
      case KeycloakEventType.OnAuthError:
        console.error('❌ Auth Error:', error);
        clearSession();
        break;
        
      case KeycloakEventType.OnReady:
        console.log('🚀 Keycloak Ready:', error?.authenticated);
        break;
    }
  });

  return null; // Componente invisible
};

const KeycloakProvider: React.FC<KeycloakProviderProps> = ({ children }) => {
  // Funciones de limpieza de sesión (siguiendo patrón Angular)
  const clearSession = () => {
    clearStorage();
    keycloak.login();
  };

  const clearStorage = () => {
    localStorage.clear();
    sessionStorage.clear();
  };

  return (
    <ReactKeycloakProvider
      authClient={keycloak}
      initOptions={keycloakInitOptions}
      onEvent={(event, error) => {
        console.log('Keycloak Event:', event, error);
        
        // Implementar la misma lógica que Angular keycloakFunction.ts
        if (event === 'onAuthLogout') {
          console.log('Logout detectado - limpiando sesión');
          // clearSession();
        }
        
        if (event === 'onAuthSuccess') {
          console.log('Autenticación exitosa - verificando session_state');
          
          // Obtener session_state actual del localStorage
          const storedSessionState = localStorage.getItem('session_state');
          
          // Obtener session_state del token de Keycloak
          const currentSessionState = keycloak.idTokenParsed?.session_state;
          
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
              // clearSession();
            } else if (currentSessionState) {
              // Actualizar session_state
              localStorage.setItem('session_state', currentSessionState);
            }
          }
        }
        
        if (event === 'onAuthError') {
          console.error('Error de autenticación:', error);
          // clearSession();
        }
        
        if (event === 'onReady') {
          console.log('Keycloak listo, autenticado:', keycloak.authenticated);
          // Seguir patrón Angular - no forzar login automáticamente
        }
      }}
      onTokens={(tokens) => {
        console.log('Tokens actualizados:', tokens);
        
        const storedSessionState = localStorage.getItem('session_state');
        console.log('Session state cambió durante actualización de tokens');
        // Verificar session_state en cada actualización de tokens
        if (keycloak.idTokenParsed?.session_state) {
          const currentSessionState = keycloak.idTokenParsed.session_state;
          
          if (storedSessionState && currentSessionState !== storedSessionState) {
            // clearSession();
          }
        }
      }}
    >
      <KeycloakAutoListener />
      {children}
    </ReactKeycloakProvider>
  );
};

export default KeycloakProvider;
export { keycloak };