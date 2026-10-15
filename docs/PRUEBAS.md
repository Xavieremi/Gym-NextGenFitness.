# Pruebas de la página NextGen Fitness

Pruebas realizadas el 15 de octubre de 2026 sobre la página servida localmente. La ejecución y revisión estuvieron asistidas por Codex.

| Comprobación | Resultado observado |
| --- | --- |
| Revisión de sintaxis de app.js con Node | Sin errores de sintaxis |
| Apertura desde un servidor local | Respuesta HTTP 200 y página cargada |
| Filtro Fuerza | Se muestran las dos clases de fuerza |
| Combinación sin coincidencias | Mensaje de estado vacío y opción para restablecer filtros |
| Restablecer filtros | Se recuperan las seis clases |
| Nombre compuesto solo por espacios | Mensaje de validación y formulario abierto |
| Reserva de Fuerza inicial | Agenda incrementada a una reserva |
| Recarga del navegador | Reserva conservada en la agenda |
| Prevención de duplicados | Botón de la clase reservada deshabilitado |
| Selección del plan Integral | Elección visible en Mi agenda |
| Cancelación de reserva | Agenda vacía y reserva eliminada |
| Vista de computadora de 1280 píxeles | Composición revisada y ancho del documento dentro de la ventana |
| Vista de celular de 375 píxeles | Composición en una columna revisada y sin desbordamiento horizontal del documento |
| Registro de errores de la página | Sin errores de consola durante las comprobaciones |

## Alcance

La reserva es una demostración local. Estas pruebas no validan un servidor de reservas, pagos, autenticación de usuarios ni sincronización entre dispositivos. Después de modificar el comportamiento, repite los recorridos afectados y actualiza el registro con el resultado real.
