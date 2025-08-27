# 🔧 Configuración del Cliente Keycloak para Tigmed Documentation

## 📋 **Información del Cliente**

- **Client ID:** `libey-client`
- **Client Protocol:** `openid-connect`
- **Access Type:** `public`
- **Realm:** `libey`

## 🌐 **Configuración de URLs**

### **Valid Redirect URIs:**
```
http://localhost:4213/*
http://localhost:4213
```

**Nota:** El `*` al final permite cualquier ruta dentro del puerto 4213

### **Web Origins:**
```
http://localhost:4213
```

## 📝 **Pasos para Configurar en Keycloak**

### **1. Acceder al Admin Console**
- URL: `http://login-dev.libey.com.pe/auth`
- Usuario: [Tu usuario admin]
- Contraseña: [Tu contraseña]

### **2. Seleccionar Realm**
- Hacer clic en el dropdown del realm
- Seleccionar `libey`

### **3. Ir a Clients**
- En el menú lateral izquierdo, hacer clic en **"Clients"**
- Buscar y hacer clic en **"libey-client"**

### **4. Configurar Settings**
- En la pestaña **"Settings"**
- Buscar el campo **"Valid Redirect URIs"**
- Agregar las URLs:
  ```
  http://localhost:4213/*
  http://localhost:4213
  ```
- Buscar el campo **"Web Origins"**
- Agregar:
  ```
  http://localhost:4213
  ```

### **5. Guardar Cambios**
- Hacer clic en **"Save"**
- Los cambios se aplicarán inmediatamente

## ⚠️ **Configuración Anterior (Comentada)**

```
# PUERTO ANTERIOR: 4204 (NO USAR PARA documentation-web)
# http://localhost:4204/*
# http://localhost:4204
```

## 🚀 **Después de la Configuración**

Una vez configurado correctamente:

1. **El error "Parámetro no válido: redirect_uri" desaparecerá**
2. **Podrás hacer login exitosamente desde localhost:4213**
3. **Serás redirigido de vuelta a tu aplicación Docusaurus**
4. **La autenticación funcionará correctamente**

## 🔍 **Verificación**

Para verificar que la configuración es correcta:

1. **Reinicia tu aplicación Docusaurus** (si está corriendo)
2. **Accede a la documentación** desde `http://localhost:4213`
3. **Intenta hacer login** - debería funcionar sin errores
4. **Verifica que eres redirigido de vuelta** a `localhost:4213`

## 📚 **Recursos Adicionales**

- [Documentación oficial de Keycloak](https://www.keycloak.org/documentation)
- [Guía de configuración de clientes](https://www.keycloak.org/docs/latest/server_admin/#_clients)
- [Solución de problemas comunes](https://www.keycloak.org/docs/latest/server_admin/#_troubleshooting)
