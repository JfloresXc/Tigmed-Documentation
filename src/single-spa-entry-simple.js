// Single-SPA entry point para Tigmed Documentation
// Versión simplificada que carga la aplicación Docusaurus en un iframe

let documentationContainer = null;
let documentationIframe = null;
let authValidationTimer = null;

// Función para crear el contenedor de la documentación
function createDocumentationContainer() {
  if (documentationContainer) {
    return documentationContainer;
  }
  
  documentationContainer = document.createElement('div');
  documentationContainer.id = 'tigmed-documentation-container';
  documentationContainer.style.cssText = `
    width: 100%;
    height: 100%;
    position: relative;
    overflow: hidden;
  `;
  
  return documentationContainer;
}

// Función para mostrar un loading
function showLoading() {
  const loadingDiv = document.createElement('div');
  loadingDiv.id = 'documentation-loading';
  loadingDiv.innerHTML = `
    
  `;
  return loadingDiv;
}

// Funciones del ciclo de vida de Single-SPA exportadas directamente
const bootstrap = function() {
  console.log('Tigmed Documentation - Bootstrap');
  return Promise.resolve();
};

const mount = function(props) {
  console.log('Tigmed Documentation - Mount', props);
  
  let callbackResponseKeyCloak = false;
  
  return new Promise((resolve) => {
    // Crear el contenedor
    const container = createDocumentationContainer();
    
    // Buscar el contenedor principal
    const mainContainer = document.getElementById('kt_content_container') || document.body;
    mainContainer.appendChild(container);
    
    // Mostrar loading
    const loading = showLoading();
    container.appendChild(loading);
    
    // Timer para validar autenticación periódicamente
     const startAuthValidationTimer = () => {
      // Limpiar timer existente si hay uno
      if (authValidationTimer) {
        clearInterval(authValidationTimer);
      }
      
      // Validar autenticación cada 30 segundos
      authValidationTimer = setInterval(() => {
        console.log('🔍 Validando estado de autenticación...');
        
        const userData = sessionStorage.getItem('auth-user');
        let isAuthenticated = false;
        
        if (userData) {
          try {
            const parsedData = JSON.parse(userData);
            isAuthenticated = parsedData && parsedData.user && parsedData.user.authenticated;
          } catch (error) {
            console.error('Error parsing user data durante validación:', error);
          }
        }
        
        if (!isAuthenticated) {
          console.log('❌ Usuario no autenticado detectado - redirigiendo al login');
          clearInterval(authValidationTimer);
          
          // Redirigir al login de Keycloak
          window.location.href = 'http://login-dev.libey.com.pe/auth/realms/libey/protocol/openid-connect/auth?client_id=libey-client&redirect_uri=' + encodeURIComponent(window.location.origin + window.location.pathname + '#/documentation') + '&response_type=code&scope=openid';
        } else {
          console.log('✅ Usuario autenticado - continuando');
        }
      }, 30000); // Validar cada 30 segundos
    };
    
    const mountDocumentation = () => {
      // Ocultar el loading
      const loadingElement = document.getElementById('documentation-loading');
      if (loadingElement) {
        loadingElement.remove();
      }
      
      // Iniciar timer de validación de autenticación
      startAuthValidationTimer();
      
      // Crear iframe para mostrar la documentación de Docusaurus
      const iframe = document.createElement('iframe');
      iframe.src = 'http://localhost:4213/';
      iframe.style.cssText = `
        width: 100%;
        height: 100vh;
        border: none;
        background: white;
      `;
      iframe.title = 'Documentación Tigmed';
      
      // Manejar errores de carga del iframe
      iframe.onerror = () => {
        console.error('Error cargando la documentación');
        container.innerHTML = `
          <div style="
            display: flex;
            justify-content: center;
            align-items: center;
            height: 400px;
            flex-direction: column;
            background: #f8f9fa;
            border: 1px solid #dee2e6;
            border-radius: 8px;
            margin: 20px;
          ">
            <div style="font-size: 48px; margin-bottom: 20px;">⚠️</div>
            <h3 style="color: #dc3545; margin-bottom: 15px;">Error al cargar la documentación</h3>
            <p style="color: #6c757d; text-align: center; margin-bottom: 20px;">
              No se pudo conectar con el servidor de documentación en el puerto 4213.
            </p>
            <button onclick="window.location.reload()" style="
              background: #007bff;
              color: white;
              border: none;
              padding: 12px 24px;
              border-radius: 4px;
              cursor: pointer;
              font-size: 16px;
            ">Reintentar</button>
          </div>
        `;
      };
      
      // Agregar el iframe al contenedor
      container.appendChild(iframe);
      
      resolve();
    };
    
    const initializeKeycloak = async () => {
      let count = 0;
      
      // Función para solicitar Keycloak al contenedor 
      const callKeycloakInstance = () => {
        const event = new CustomEvent('callKeycloack', {
          detail: { callKeycloack: true }
        });
        window.dispatchEvent(event);
      };
      
      // Configurar listener para eventos del contenedor 
      const setKeycloakInstance = () => {
        const handleEvent = (event) => {
          if (event.detail && event.detail.userData) {
            console.log('📡 Datos recibidos del contenedor:', event.detail.userData);
            callbackResponseKeyCloak = true;
            
            // Guardar datos de usuario
            sessionStorage.setItem('auth-user', JSON.stringify(event.detail.userData));
            
            // Montar documentación
            mountDocumentation();
            
            // Limpiar listener
            window.removeEventListener('eventKeycloack', handleEvent);
          }
        };
        
        window.addEventListener('eventKeycloack', handleEvent);
      };
      
      // Configurar listener
      setKeycloakInstance();
      
      const interval = setInterval(() => {
        if (callbackResponseKeyCloak || count >= 2) {
          clearInterval(interval);
          if (!callbackResponseKeyCloak) {
            // Si no se recibió respuesta, continuar sin autenticación
            console.log('No se recibió respuesta de Keycloak, continuando sin autenticación...');
            mountDocumentation();
          }
        } else {
          callKeycloakInstance();
        }
        count++;
      }, 1000);
    };
    
    // Verificar si hay datos de usuario existentes
    const userData = sessionStorage.getItem('auth-user');
    if (userData) {
      try {
        const parsedData = JSON.parse(userData);
        if (parsedData && parsedData.user) {
          console.log('Usuario autenticado encontrado:', parsedData.user.userCode || 'Usuario');
          mountDocumentation();
          return;
        }
      } catch (error) {
        console.error('Error parsing user data:', error);
      }
    }
    
    // Si no hay datos de usuario, inicializar proceso de Keycloak
     initializeKeycloak();
  });
};

const unmount = function() {
  console.log('Tigmed Documentation - Unmount');
  
  return new Promise((resolve) => {
    // Limpiar el timer de validación de autenticación
    if (typeof authValidationTimer !== 'undefined' && authValidationTimer) {
      console.log('🧹 Limpiando timer de validación de autenticación');
      clearInterval(authValidationTimer);
      authValidationTimer = null;
    }
    
    if (documentationContainer && documentationContainer.parentNode) {
      documentationContainer.parentNode.removeChild(documentationContainer);
    }
    
    // Limpiar referencias
    documentationContainer = null;
    documentationIframe = null;
    
    resolve();
  });
};

// Para debugging
if (typeof window !== 'undefined') {
  window.tigmedDocumentation = {
    bootstrap,
    mount,
    unmount
  };
  console.log('Tigmed Documentation Microfrontend loaded');
}

// Exportar las funciones del ciclo de vida para UMD
if (typeof module !== 'undefined' && module.exports) {
  // CommonJS
  module.exports = { bootstrap, mount, unmount };
} else if (typeof window !== 'undefined') {
  // Global/UMD
  window.TigmedDocumentationWeb = { bootstrap, mount, unmount };
}

// También exportar usando ES6 para compatibilidad
export { bootstrap, mount, unmount };