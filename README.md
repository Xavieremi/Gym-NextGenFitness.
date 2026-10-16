# NextGen Fitness

Página de demostración académica para el curso Herramientas de Desarrollo. Permite explorar modalidades de entrenamiento, filtrar clases, comparar planes y gestionar reservas de práctica.

## Abrir la página

Abre `dist/index.html` en un navegador moderno. No necesitas instalar dependencias.

Para trabajar con un servidor local, si tienes Python instalado, ejecuta desde la carpeta del proyecto:

```sh
python -m http.server 4173 --directory dist
```

Abre después `http://localhost:4173`.

### Vista previa en Codex

Si el visor abre únicamente el HTML y no carga los archivos vecinos, genera una
vista previa que incluya los estilos, las fuentes, las imágenes y el JavaScript:

```sh
python3 scripts/build-preview.py
```

Abre `.sites-local/nextgen-preview.html` en el panel. Regenera ese archivo después
de cambiar la página; los archivos que se editan están en `dist/`. La vista previa
generada está excluida de Git y puede abrirse sin servidor ni acceso a la red.
La conservación de reservas sigue dependiendo de que el visor permita
almacenamiento local y la interacción requiere que permita ejecutar JavaScript.

## Obtener una copia con Git

El nombre remoto termina en un punto. La carpeta local se indica expresamente sin ese punto para utilizarla en Windows.

```sh
git clone https://github.com/Xavieremi/Gym-NextGenFitness..git Gym-NextGenFitness
cd Gym-NextGenFitness
```

La implementación inicial se propone en `feature/sitio-inicial`. Mientras su pull request esté abierto, consulta esa rama para ver la página y la guía completa.

## Funciones de la demostración

- Filtros de clases por modalidad y fecha, con recuperación cuando no hay coincidencias.
- Reserva de una clase con nombre o alias y validación de campos.
- Agenda con cancelación de reservas y prevención de duplicados.
- Selección de un plan de práctica.
- Conservación de la agenda y el plan en el navegador cuando permite almacenamiento local.
- Diseño adaptable a computadora y celular y diálogos accesibles por teclado.

Los horarios y planes son ilustrativos. Las reservas no se envían a un gimnasio ni generan cobros. La agenda no se sincroniza entre dispositivos. Las funciones de usuarios, pagos, administración y servicios compartidos quedan fuera de esta primera versión.

## Archivos del proyecto

```text
dist/
  index.html
  styles.css
  app.js
  assets/
docs/
  GUIA_ENTREGABLE_II.md
  ESTADO_ENTREGABLE.md
  BITACORA.md
  ACUERDOS.md
  PRUEBAS.md
  evidencias/
CHANGELOG.md
```

## Documentación del curso

Comienza con [la guía paso a paso](docs/GUIA_ENTREGABLE_II.md). Conserva capturas y enlaces de lo que realmente ejecutes. El [estado del entregable](docs/ESTADO_ENTREGABLE.md) diferencia las evidencias existentes de las prácticas pendientes.

La implementación inicial y sus archivos de documentación fueron preparados con asistencia de Codex. La revisión humana y la ejecución de las prácticas del curso se registran por separado.
