import React, { ReactNode, useEffect } from 'react';
import { useKeycloak } from './useKeycloak';

interface ProtectedRouteProps {
  children: ReactNode;
  fallback?: ReactNode;
  requireAuth?: boolean;
}

// Componente de loading mientras se verifica la autenticación
const AuthLoadingComponent = () => (
  <div style={{
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '50vh',
    flexDirection: 'column'
  }}>
    <div style={{
      border: '4px solid #f3f3f3',
      borderTop: '4px solid #3498db',
      borderRadius: '50%',
      width: '30px',
      height: '30px',
      animation: 'spin 1s linear infinite'
    }}></div>
  </div>
);

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ 
  children, 
  // fallback = <LoginRequiredComponent />, 
  requireAuth = true 
}) => {
  const { initialized, isAuthenticated, login } = useKeycloak();

  useEffect(() => {
    // La aplicación se carga y la autenticación se maneja según necesidad
    if (initialized && requireAuth && !isAuthenticated) {
      console.log('Usuario no autenticado');
    }
  }, [initialized, isAuthenticated, requireAuth, login]);

  // Mientras Keycloak se inicializa
  if (!initialized) {
    return <AuthLoadingComponent />;
  }

  // Siguiendo el patrón Angular - permitir acceso sin autenticación
  // La aplicación se carga independientemente del estado de autenticación
  return <>{children}</>;
};

export default ProtectedRoute;