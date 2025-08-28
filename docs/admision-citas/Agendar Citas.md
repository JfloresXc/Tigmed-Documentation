# Agendar Citas

## 1. Descripción general

El submódulo **Agendar Citas** permite la gestión y programación de citas médicas para pacientes ya registrados, dentro de turnos y médicos previamente ya definidos. Facilita la creación de citas bajo diferentes planes de atención, con flujos funcionales adaptados a cada plan (Particular, Asegurado y Convenio).

## 2. Alcance y objetivos

Este submódulo cubre la funcionalidad completa para el agendamiento de citas de pacientes, incluyendo la selección de especialidad médica, verificación y actualización de datos del paciente, selección de fechas y horas según turnos asignados, y registro de citas según el plan de atención. Busca optimizar la asignación de citas y asegurar el correcto pago e integración con el módulo de Caja.

## 3. Funcionalidades principales

- Selección de especialidad médica para agendar cita.
- Búsqueda y verificación de paciente mediante tipo y número de documento.
- Actualización de datos del paciente en caso de existir en base de datos.
- Selección de fecha y hora disponible según turnos asignados al médico.
- Gestión de flujos diferenciados por planes de atención: Particular, Asegurado y Convenio.
- Registro de citas tanto para consultas ambulatorias como para procedimientos.
- Manejo específico para procedimientos con selección de órdenes clínicas o externas, datos y responsables del procedimiento, asignación de consultorio o sala y duración en turnos.
- Visualización de citas agendadas con opción para acceso directo a módulo de caja para pago.
- Integración directa con módulo de Admisión y Citas para actualización y sincronización de datos.

## 4. Historias de Usuario

### Historia 1: Agendar cita con paciente registrado para consulta ambulatoria con plan Particular

- **Descripción:** Como asistente médico deseo agendar una consulta para un paciente ya registrado, seleccionando el médico, fecha, hora y plan particular, para gestionar correctamente la cita y pago.
- **Criterios de Aceptación:** Se permite buscar paciente y actualizar datos; se registra cita con tarifa, observación o cita de cortesía; cita aparece en lista con opción “Ir a Caja”.
- **Restricciones y validaciones:** El paciente debe estar registrado o en caso contrario se muestra modal; fecha/hora debe existir en turnos médicos; campos Tarifa y Plan Particular obligatorios.
- **Integraciones:** Módulo de Admisión y Citas, módulo de Caja.
- **Gestión de errores y mensajes:** Mensaje si paciente no existe; validaciones obligatorias y errores en selección de turno o datos incompletos.

### Historia 2: Agendar cita para procedimiento con plan Particular

- **Descripción:** Como asistente médico deseo registrar un procedimiento para un paciente con un médico asignado, especificando tipo de orden, procedimiento, responsable, consultorio y duración, y registrar tarifa y observaciones.
- **Criterios de Aceptación:** Se permite seleccionar orden clínica o externa, agregar uno o varios procedimientos con responsables; se activa tarifa si se completan datos necesarios; cita aparece en lista con opción “Ir a Caja”.
- **Restricciones y validaciones:** Campos Consultorio/Sala, Turnos y Procedimiento deben ser seleccionados para activar pestaña tarifa; validación de cantidad y precio; selección obligatoria de responsable.
- **Integraciones:** Módulo de Admisión y Citas, módulo de Caja.
- **Gestión de errores y mensajes:** Mensajes para campos obligatorios no seleccionados; error si cantidad o precio no son numéricos o están vacíos.

### Historia 3: Búsqueda y actualización de datos de paciente

- **Descripción:** Desde la vista de agenda de citas, ingresar tipo y número de documento para buscar paciente, mostrar modal de actualización si existe o de registro si no.
- **Criterios de Aceptación:** Modal de actualización se muestra si paciente existe, permitiendo modificar datos; modal de registro si paciente no existe.
- **Restricciones y validaciones:** Validar que el número de documento sea correcto; bloquear guarda si datos obligatorios faltan.
- **Integraciones:** Módulo de Pacientes, base de datos de usuarios.
- **Gestión de errores y mensajes:** Mensajes de error en búsqueda si documento inválido o no encontrado.

## 5. Flujos de trabajo / Casos de uso

### Flujo general de Agendar cita

1. Elegir especialidad médica.
2. Seleccionar médico de especialidad.
3. Seleccionar tipo y número de documento del paciente.
4. Presionar Buscar para validar existencia.
5. En caso paciente registrado: mostrar modal de actualización; actualizar datos y guardar si necesario.
6. Elegir mes y día para cita.
7. Seleccionar hora disponible según turnos asignados al médico y se abrirá un formulario para registrar una cita.

### Flujo para plan Particular – Consulta Ambulatoria

1. Seguir el Flujo general de Agendar cita.
2. Seleccionar tipo de cita “Consulta”.
3. Elegir canal de atención (ej. Call Center).
4. Seleccionar el plan de atención “Plan Particular”, se habilitará la pestaña "Tarifa".
5. Registrar observación o marcar cita de cortesía.
6. Guardar cita.
7. La cita aparecerá en la programación con la opción “Ir a Caja”.

### Flujo para plan Asegurado – Consulta Ambulatoria

1. Seguir el Flujo general de Agendar cita.
2. Seleccionar tipo de cita “Consulta”.
3. Elegir canal de atención (ej. Call Center).
4. Seleccionar el plan de atención correspondiente, se habilitarán las pestañas "Autorización sin SITEDS", "Beneficios" y "Tarifa".
4.1. En caso no aparezca el plan deseado, deberá ser buscado en la opción "Sincronizar por IAFAS".
4.2. En caso de error, deberá ser sincronizado manualmente con SITEDS con la opción "Sincronizar planes" ubicada en Admisión y Citas > Registrar paciente > Seleccionar paciente > Planes de atención > Sincronizar planes.
5. Activar la opción "SITEDS" si quiere autorizar la cita automáticamente mediante SITEDS, se deshabilitará la pestaña "Autorización sin SITEDS". Caso contrario deberá llenar los campos ubicados en la pestaña "Autorización sin SITEDS" llamando a la aseguradora.
6. Escoger el beneficio a usar de la aseguradora en la pestaña "Beneficios".
7. Registrar observación en la pestaña "Tarifa" (opcional).
8. Generar hoja de autorización el día que se vaya a dar la cita.
9. Guardar cita.
10. La cita podrá ser visualizada en la programación del día.

### Flujo para plan Convenio – Consulta Ambulatoria

1. Seguir el Flujo general de Agendar cita.
2. Seleccionar tipo de cita “Consulta”.
3. Elegir canal de atención (ej. Call Center).
4. Seleccionar el plan de atención de Convenio correspondiente, se habilitará la pestaña "Tarifa".
4.1. En caso no aparezca el plan deseado, deberá ser buscado en la opción "Sincronizar convenio".
4.2. En caso de error, deberá ser sincronizado manualmente con la opción "Agregar plan" ubicada en Admisión y Citas > Registrar paciente > Seleccionar paciente > Planes de atención > Agregar plan. Si dicho Convenio requiere Carta de Garantía u Orden de Atención, dichos campos también deberán ser llenados clickeando el nombre del plan posterior a su registro.
5. Registrar observación en la pestaña "Tarifa" (opcional).
6. Guardar cita.
7. La cita podrá ser visualizada en la programación del día.

### Flujo para Procedimiento

1. Seguir el Flujo general de Agendar cita
2. Seleccionar tipo “Procedimiento”.
3. Elegir tipo de orden (clínica o externa).
4. Si es orden externa, seleccionar un plan. Si es orden de clínica, digitar el Número de Cuenta. Se habilitará la opción "Datos del procedimiento".
5. Buscar por tarifa o procedimiento.
6. Seleccionar responsable (médico o empresa).
7. Ingresar cantidad y precio. Repetir para múltiples procedimientos.
8. Seleccionar consultorio o sala.
9. Ingresar duración en turnos asignados.
10. Si Consultorio/Sala, Turnos y Procedimiento están completos, se habilitará la  pestaña "Tarifa".
11. Registrar observación o marcar cita prequirúrgica.
12. Guardar cita.
13. La cita aparecerá en la programación con la opción “Ir a Caja”.

## 6. Anexos / referencias

- Diagrama de flujo resumen para la agenda de citas según plan de atención y tipo de cita.
- Modelo de datos para Entidades Paciente, Médico, Cita, Procedimiento y Turno.
- Esquema de integración con Módulo de Admisión y Módulo de Caja.