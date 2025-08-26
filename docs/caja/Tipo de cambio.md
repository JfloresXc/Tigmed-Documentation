# Documentación Funcional - Submódulo Tipo de Cambio

## 1. Descripción general

Este submódulo permite gestionar los tipos de cambio de moneda, fundamentalmente para operaciones contables que involucran transacciones en moneda extranjera. Facilita el registro, actualización y consulta de los tipos de cambio oficiales y de negocio, asegurando la correcta conversión y registro de las operaciones financieras.

## 2. Alcance y objetivos

El submódulo aborda el registro y consulta de tipos de cambio, principalmente del dólar estadounidense como moneda de referencia. Permite ingresar el tipo de cambio oficial (compra y venta), replicarlo opcionalmente al tipo de cambio de negocio con valores manuales, y realizar búsquedas históricas por fechas y tipo de moneda. Su objetivo es mantener la integridad y actualización de los valores de cambio para usos contables precisos.

## 3. Funcionalidades principales

- Registro de nuevo tipo de cambio con selección de moneda (actualmente solo dólar).
- Ingreso de tipo de cambio oficial: precio de compra y precio de venta.
- Opción para replicar el tipo de cambio oficial al tipo de cambio de negocio.
- Permite ingresar manualmente el valor de compra y venta del tipo de cambio de negocio.
- Búsqueda de tipos de cambio registrados por fecha y tipo de moneda.

## 4. Historias de Usuario

(Se desarrollarán historias de usuario relacionadas con el registro, modificación y consulta de tipos de cambio, con criterios específicos de validación e integración.)

## 5. Flujos de trabajo / Casos de uso

### Flujo principal de gestión de tipo de cambio

1. El usuario accede al módulo de tipo de cambio.
2. Selecciona la opción para registrar un nuevo tipo de cambio.
3. Ingresa el tipo de moneda a utilizar (dólar).
4. Registra el tipo de cambio oficial: valores de compra y venta.
5. Decide si replicar el tipo de cambio oficial al tipo de cambio de negocio.
6. En caso afirmativo, ingresa manualmente los valores de compra y venta para el tipo de cambio de negocio.
7. Guarda el registro del tipo de cambio.
8. Para consultar tipos de cambio anteriores, el usuario filtra por fecha y tipo de moneda.
9. El sistema muestra los registros que cumplen con los criterios.

## 6. Anexos / referencias

- Diagrama de flujo para registro y consulta de tipos de cambio.
- Documentación sobre normativas y regulaciones para uso de tipos de cambio en contabilidad.
- Referencias a fuentes oficiales de tipos de cambio, como la Superintendencia de Banca y Seguros (SBS).
