# Documentación Funcional - Submódulo Operaciones de Caja

## 1. Descripción general

Este submódulo gestiona las operaciones diarias de apertura y cierre de caja, así como la consulta de pagos pendientes por paciente. Está orientado a controlar efectivamente el flujo de dinero en caja y asegurar la correcta gestión de los cobros pendientes asociados a pacientes.

## 2. Alcance y objetivos

Abarca la apertura y cierre de cajas, permitiendo registrar el estado financiero inicial y final, y la consulta de pagos pendientes de pacientes mediante búsqueda por tipo y número de documento. Su objetivo es garantizar el control preciso del efectivo y otros medios de pago, facilitando la gestión operativa de caja y la cobranza.

## 3. Funcionalidades principales

- Apertura de caja con registro del monto inicial.
- Cierre de caja con verificación y registro del monto final.
- Búsqueda de pacientes por tipo y número de documento.
- Visualización de pagos pendientes de pacientes para su gestión.
- Control y registro de los movimientos de caja durante el turno.

## 4. Historias de Usuario

(Se desarrollarán historias de usuario específicas para la apertura, cierre y gestión de pagos pendientes, con criterios de aceptación, validaciones y mensajes de error.)

## 5. Flujos de trabajo / Casos de uso

### Flujo de apertura y cierre de caja

1. El usuario accede al módulo de operaciones de caja.
2. Selecciona la opción para apertura de caja y registra el monto inicial.
3. Durante el turno, el usuario puede buscar pacientes ingresando tipo y número de documento.
4. El sistema presenta los pagos pendientes del paciente para proceder con el cobro.
5. Al finalizar el turno, el usuario realiza el cierre de caja registrando el monto final.
6. El sistema verifica y almacena el cierre, generando reportes y alertas si existieran diferencias.

## 6. Anexos / referencias

- Diagrama de flujo de apertura y cierre de caja.
- Manual de procedimientos para control de movimientos en caja.
- Referencias normativas para gestión y control de efectivo y medios de pago.
