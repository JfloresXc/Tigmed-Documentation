import React from 'react';
import ReactDOM from 'react-dom';
import singleSpaReact from 'single-spa-react';
import { KeycloakProvider, ProtectedRoute } from './keycloak';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { BrowserRouter } from 'react-router-dom';
import './css/custom.css';

// Componente principal de la aplicación de documentación
const DocumentationApp: React.FC = () => {
  const { siteConfig } = useDocusaurusContext();
  
  return (
    <KeycloakProvider>
      <ProtectedRoute requireAuth={true}>
        <Layout
          title={`${siteConfig.title}`}
          description="Documentación del Sistema Tigmed">
          <main style={{ padding: '20px' }}>
            <div className="container">
              <h1>Documentación Tigmed</h1>
              <p>Sistema de Información Hospitalaria - Documentación Técnica y Funcional</p>
              
              <div className="row">
                <div className="col col--6">
                  <div className="card">
                    <div className="card__header">
                      <h3>📚 Documentación Técnica</h3>
                    </div>
                    <div className="card__body">
                      <p>Documentación generada automáticamente del código fuente.</p>
                      <a href="/docs/intro" className="button button--primary">
                        Ver Documentación
                      </a>
                    </div>
                  </div>
                </div>
                
                <div className="col col--6">
                  <div className="card">
                    <div className="card__header">
                      <h3>🏥 Glosario Médico</h3>
                    </div>
                    <div className="card__body">
                      <p>Términos y conceptos del sistema hospitalario.</p>
                      <a href="/docs/glosario" className="button button--secondary">
                        Ver Glosario
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="row" style={{ marginTop: '20px' }}>
                <div className="col col--6">
                  <div className="card">
                    <div className="card__header">
                      <h3>⚙️ Procedimientos</h3>
                    </div>
                    <div className="card__body">
                      <p>Guías paso a paso para el uso del sistema.</p>
                      <a href="/docs/procedimientos" className="button button--success">
                        Ver Procedimientos
                      </a>
                    </div>
                  </div>
                </div>
                
                <div className="col col--6">
                  <div className="card">
                    <div className="card__header">
                      <h3>📰 Novedades</h3>
                    </div>
                    <div className="card__body">
                      <p>Últimas actualizaciones y noticias del sistema.</p>
                      <a href="/blog" className="button button--info">
                        Ver Novedades
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </Layout>
      </ProtectedRoute>
    </KeycloakProvider>
  );
};

// Configuración de single-spa-react
const lifecycles = singleSpaReact({
  React,
  ReactDOM,
  rootComponent: DocumentationApp,
  errorBoundary(err, info, props) {
    console.error('Error en Tigmed Documentation:', err, info);
    return (
      <div style={{ 
        padding: '20px', 
        backgroundColor: '#f8d7da', 
        border: '1px solid #f5c6cb',
        borderRadius: '4px',
        color: '#721c24'
      }}>
        <h3>Error en la Documentación</h3>
        <p>Ha ocurrido un error al cargar la documentación. Por favor, recarga la página.</p>
        <details>
          <summary>Detalles del error</summary>
          <pre>{err.toString()}</pre>
        </details>
      </div>
    );
  },
  domElementGetter: () => {
    // Buscar el contenedor específico o crear uno
    let container = document.getElementById('tigmed-documentation-root');
    if (!container) {
      container = document.createElement('div');
      container.id = 'tigmed-documentation-root';
      container.style.width = '100%';
      container.style.height = '100%';
      
      // Buscar el contenedor principal del microfrontend
      const mainContainer = document.getElementById('kt_content_container') || document.body;
      mainContainer.appendChild(container);
    }
    return container;
  }
});

// Exportar las funciones del ciclo de vida de single-spa
export const { bootstrap, mount, unmount } = lifecycles;

// Para debugging
if (process.env.NODE_ENV === 'development') {
  console.log('Tigmed Documentation Microfrontend - Entry point loaded');
  console.log('Lifecycle functions:', { bootstrap, mount, unmount });
}