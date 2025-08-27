import React, { ReactNode } from 'react';
import KeycloakProvider from '../keycloak/KeycloakProvider';
import ProtectedRoute from '../keycloak/ProtectedRoute';
import KeycloakEventHandler from '../keycloak/KeycloakEventHandler';

interface RootProps {
  children: ReactNode;
}

// Componente de fallback para errores críticos
const KeycloakFallback: React.FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <div>
      {process.env.NODE_ENV === 'development' && (
        <div style={{
          background: '#fff3cd',
          border: '1px solid #ffeaa7',
          color: '#856404',
          padding: '10px',
          margin: '10px 0',
          borderRadius: '4px',
          fontSize: '14px'
        }}>
          ⚠️ Modo desarrollo: Usando fallback de autenticación
        </div>
      )}
      {children}
    </div>
  );
};

export default function Root({ children }: RootProps) {
  // Keycloak habilitado con manejo de eventos (siguiendo patrón Angular)
  if (process.env.NODE_ENV === 'development') {
    try {
      return (
        <KeycloakProvider>
            {children}
        </KeycloakProvider>
      );
    } catch (error) {
      console.warn('Error inicializando Keycloak, usando fallback:', error);
      return <KeycloakFallback>{children}</KeycloakFallback>;
    }
  }

  return (
    <KeycloakProvider>
      <KeycloakEventHandler>
        <ProtectedRoute>
          {children}
        </ProtectedRoute>
      </KeycloakEventHandler>
    </KeycloakProvider>
  );
}