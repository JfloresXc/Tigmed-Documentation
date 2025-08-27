---
sidebar_position: 6
---

# 🔐 Integración de Keycloak

Esta página demuestra la integración de Keycloak en React siguiendo patrones similares a Angular.

## Características Implementadas

### 🎯 Suscripción a Eventos
Similar a `keycloak.keycloakEvents$.subscribe()` en Angular, ahora puedes suscribirte a eventos de Keycloak:

```typescript
import { useKeycloakEvents, KeycloakEventType } from '../keycloak';

// En tu componente
useKeycloakEvents((eventType, error) => {
  switch (eventType) {
    case KeycloakEventType.OnAuthSuccess:
      console.log('✅ Autenticación exitosa');
      break;
    case KeycloakEventType.OnAuthLogout:
      console.log('🚪 Logout detectado');
      break;
    case KeycloakEventType.OnTokenExpired:
      console.log('⏰ Token expirado');
      break;
  }
});
```

### 🔄 Manejo de Session State
Implementación del mismo patrón que Angular para manejar `session_state`:

- Verificación automática de cambios en `session_state`
- Limpieza de sesión cuando el `session_state` cambia
- Almacenamiento en `localStorage` para persistencia

### 📡 Comunicación entre Microfrontends
Compatibilidad con eventos personalizados para comunicación:

```javascript
// Solicitar datos de Keycloak (como en Angular)
const event = new CustomEvent('callKeycloack', {
  detail: { callKeycloack: true }
});
window.dispatchEvent(event);

// Escuchar respuestas
window.addEventListener('eventKeycloack', (event) => {
  console.log('Datos recibidos:', event.detail.userData);
});
```

### 🛡️ Hooks Personalizados

#### `useKeycloakSession`
Equivalente a `InstanceKeycloakService` de Angular:

```typescript
const { 
  getUserData, 
  clearSession, 
  isTokenExpired, 
  updateToken, 
  authenticated 
} = useKeycloakSession();
```

#### `useKeycloakEvents`
Para suscribirse a eventos de Keycloak:

```typescript
const { keycloak } = useKeycloakEvents((eventType, error) => {
  // Manejar eventos
});
```

## Comparación con Angular

| Angular | React |
|---------|-------|
| `keycloak.keycloakEvents$.subscribe()` | `useKeycloakEvents()` |
| `InstanceKeycloakService` | `useKeycloakSession()` |
| `KeycloakEventType.OnAuthSuccess` | `KeycloakEventType.OnAuthSuccess` |
| `app.component.ts` eventos | `KeycloakEventHandler.tsx` |
| `keyCloakInitializer()` | `KeycloakProvider` con eventos |

## Configuración

### 1. Envolver la aplicación

```tsx
import { KeycloakProvider, KeycloakEventHandler } from './keycloak';

function App() {
  return (
    <KeycloakProvider>
      <KeycloakEventHandler>
        {/* Tu aplicación */}
      </KeycloakEventHandler>
    </KeycloakProvider>
  );
}
```

### 2. Usar en componentes

```tsx
import { useKeycloakSession, useKeycloakEvents, KeycloakEventType } from './keycloak';

function MyComponent() {
  const { authenticated, getUserData } = useKeycloakSession();
  
  useKeycloakEvents((eventType) => {
    if (eventType === KeycloakEventType.OnAuthSuccess) {
      console.log('Usuario autenticado:', getUserData());
    }
  });
  
  return (
    <div>
      {authenticated ? 'Autenticado' : 'No autenticado'}
    </div>
  );
}
```

## Beneficios

- ✅ **Consistencia:** Mismo patrón que Angular
- ✅ **Eventos:** Suscripción reactiva a cambios de estado
- ✅ **Session State:** Manejo automático de sesiones
- ✅ **Comunicación:** Compatible con otros microfrontends
- ✅ **TypeScript:** Tipado completo y seguro
- ✅ **Hooks:** API moderna y reutilizable

## Notas Técnicas

- Los eventos se manejan automáticamente en `KeycloakEventHandler`
- El `session_state` se verifica en cada evento de autenticación
- La limpieza de sesión incluye `localStorage` y `sessionStorage`
- Compatible con la arquitectura de microfrontends Single-SPA