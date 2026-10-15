# Guía del Entregable II de NextGen Fitness

Esta guía indica qué ejecutar, qué comprobar y qué capturar para documentar los apartados 2.3 a 2.6 del curso Herramientas de Desarrollo. Trabaja sobre el repositorio nuevo de Xavieremi y registra los resultados después de realizar cada práctica.

Repositorio de trabajo: https://github.com/Xavieremi/Gym-NextGenFitness.

Fecha de preparación: 15 de octubre de 2026.

## Antes de comenzar

1. Abre el repositorio con tu cuenta Xavieremi y verifica que puedes consultar sus archivos.
2. Utiliza Git Bash en Windows para ejecutar los comandos de esta guía. Comprueba la instalación con `git --version`.
3. Conserva las capturas proporcionadas de la creación y del repositorio vacío. Tienen los nombres E01 y E02 en `docs/evidencias`.
4. Para cada apartado del informe incluye objetivo, procedimiento realizado, captura o enlace y resultado observado. Diferencia la planificación de las actividades ya ejecutadas.
5. Los ejemplos utilizan `main`, la rama principal comprobada de este repositorio. La propuesta inicial de página y documentación está en `feature/sitio-inicial` hasta que se integre su pull request.

La página incluida es una demostración académica. Sus horarios, planes y reservas permiten practicar el flujo de trabajo del proyecto.

## 2.3.1 Repositorios remotos y plataformas de colaboración

### Crear y reconocer el repositorio

La creación ya cuenta con dos capturas: formulario bajo la cuenta Xavieremi y configuración rápida del repositorio vacío. En el informe explica el nombre, el propietario y la visibilidad privada. Adjunta E01 y E02 y conserva el enlace del repositorio.

### Clonar y comprobar la conexión

En Git Bash, ubícate en la carpeta donde guardarás el proyecto y ejecuta:

```sh
git clone https://github.com/Xavieremi/Gym-NextGenFitness..git Gym-NextGenFitness
cd Gym-NextGenFitness
git remote -v
git branch --show-current
git status
```

El nombre remoto termina en un punto. El último argumento de clone crea una carpeta local sin ese punto para trabajar en Windows. Si Git solicita iniciar sesión, utiliza la cuenta que tiene acceso.

Guarda E03 con la clonación y E04 con la URL de origin, la rama y el estado. Clone configura origin automáticamente. El paso de agregarlo manualmente solo corresponde a una carpeta Git que todavía no tiene ese remoto [2].

Si trabajas con una carpeta Git existente, revisa `git remote -v` antes de modificar su conexión. Para una carpeta sin origin, el comando es:

```sh
git remote add origin https://github.com/Xavieremi/Gym-NextGenFitness..git
```

### Preparar y subir un cambio pequeño

Primero revisa el pull request inicial de la página. Cuando se haya integrado, actualiza main y crea una rama para tus evidencias. Si tienes cambios locales pendientes, confírmalos o resuélvelos antes de cambiar de rama.

```sh
git switch main
git pull --ff-only origin main
git switch -c docs/evidencias-entregable
```

Crea con tu editor el archivo `docs/avance-personal.md`. Escribe la fecha, la actividad que realizaste y qué aprendiste. Después ejecuta:

```sh
git add docs/avance-personal.md
git diff --cached
git commit -m "docs: registrar avance personal del entregable"
git push -u origin docs/evidencias-entregable
```

Captura E05 con el commit y la subida. Usa mensajes que correspondan al contenido. Si Git solicita nombre o correo del autor, configúralos para esta carpeta con tus datos reales; evita que el correo quede visible en una captura innecesaria.

### Descargar un cambio remoto

Para comprobar una descarga real, realiza un cambio en esta misma rama desde la página de GitHub o coordina un aporte desde otra copia. Después ejecuta en la copia local limpia:

```sh
git pull --ff-only origin docs/evidencias-entregable
git log -3 --oneline
```

Guarda E06 y comprueba que el archivo actualizado llegó a tu copia. Si el resultado indica que ya está actualizado, registra ese resultado sin afirmar que se descargaron modificaciones nuevas.

## 2.3.2 Integración de equipos en entornos distribuidos

### Accesos y responsabilidades

1. El propietario abre Settings y entra en Collaborators, dentro de Access.
2. Selecciona Add people, busca la cuenta real del integrante y envía la invitación.
3. El integrante acepta y comprueba que puede abrir el repositorio. Guarda E07 con el acceso aceptado [3].
4. Registra por separado los roles del trabajo, como interfaz, pruebas y documentación. En un repositorio personal los niveles de GitHub son propietario y colaborador; los roles académicos se describen en las tarjetas y la bitácora [4].
5. Cada integrante trabaja en una rama y registra su aporte mediante commits. Anota quién desarrolló, quién revisó y qué cambió.

### Aporte mediante fork

1. Un integrante distinto del propietario abre el repositorio y utiliza Fork si la política y la cuenta lo permiten. Selecciona su propia cuenta como destino [5].
2. Desde Code copia la URL HTTPS de su fork. En su computadora clona esa URL en una carpeta nueva.
3. Dentro de la copia del fork añade el repositorio original como upstream:

```sh
git remote add upstream https://github.com/Xavieremi/Gym-NextGenFitness..git
git remote -v
git switch -c docs/aporte-equipo
```

4. Crea `docs/aporte-equipo.md` con un aporte real, confírmalo y sube la rama al origin del fork.
5. En GitHub abre un pull request cuyo destino sea Xavieremi/Gym-NextGenFitness. y cuyo origen sea la rama del fork. Captura E08 mostrando ambos repositorios.
6. Un integrante revisa el aporte y registra su decisión. Describe el caso real en el informe.

Si GitHub impide el fork del repositorio privado, registra esa restricción y acuerda con el docente cómo demostrar ese punto. No reemplaces la evidencia de fork por una captura de una rama interna sin explicarlo.

## 2.4.1 Flujo de pull request

Puedes usar el pull request inicial para estudiar el flujo y luego repetirlo con la rama `docs/evidencias-entregable`.

1. Abre Pull requests y selecciona New pull request.
2. Configura base como main y compare como docs/evidencias-entregable.
3. En Files changed comprueba que aparece únicamente el aporte esperado. Guarda E09.
4. Escribe un título claro y una descripción con el cambio, su propósito y la validación realizada.
5. Crea el pull request y selecciona un revisor real desde Reviewers, cuando esté disponible para tu cuenta.
6. El revisor abre Files changed y Review changes. Puede comentar, solicitar ajustes o aprobar. Guarda E10 con la revisión efectivamente enviada [6].
7. Atiende los comentarios mediante nuevos commits en la misma rama. Verifica las comprobaciones antes de fusionar.
8. Cuando el cambio esté revisado, utiliza Merge pull request y confirma la integración. Guarda E11 con el estado Merged.
9. Actualiza la copia local:

```sh
git switch main
git pull --ff-only origin main
git log -5 --oneline
```

El autor no puede aprobar formalmente su propio pull request [6]. Si trabajas de manera individual, registra la autorrevisión como tal y consulta al docente cómo cumplir la revisión entre personas. La preparación asistida de la página no equivale a una aprobación humana.

## 2.4.2 Manejo de conflictos en fusión

Ejecuta este ejercicio en una copia local separada. La práctica utiliza un archivo de texto propio y no requiere subir los conflictos a main.

### Preparar dos cambios incompatibles

1. Fuera de la carpeta del proyecto, crea la copia de práctica:

```sh
git clone https://github.com/Xavieremi/Gym-NextGenFitness..git NextGen-practica
cd NextGen-practica
git switch -c practica/base-conflicto
```

2. Crea `evidencia-conflicto.txt` con una sola línea: `Estado: pendiente`. Guarda y confirma:

```sh
git add evidencia-conflicto.txt
git commit -m "docs: preparar archivo para practicar conflictos"
git switch -c practica/conflicto-a
```

3. Cambia esa línea a `Estado: revisado por A`. Guarda y confirma:

```sh
git add evidencia-conflicto.txt
git commit -m "docs: registrar revision A"
git switch practica/base-conflicto
git switch -c practica/conflicto-b
```

4. En la rama B cambia la misma línea a `Estado: revisado por B`. Guarda y ejecuta:

```sh
git add evidencia-conflicto.txt
git commit -m "docs: registrar revision B"
git merge practica/conflicto-a
git status
```

### Resolver y verificar

1. Captura E12 con el conflicto y las ramas implicadas. Abre el archivo y guarda E13 mostrando los marcadores de conflicto.
2. Edita el archivo para dejar una decisión conjunta, por ejemplo `Estado: revisiones A y B completadas`. Retira los marcadores `<<<<<<<`, `=======` y `>>>>>>>` [7].
3. Guarda y confirma la resolución:

```sh
git add evidencia-conflicto.txt
git commit -m "docs: resolver conflicto de practica"
git status
git log --graph --oneline --all -8
```

4. Captura E14 con el archivo resuelto y el historial. Explica qué cambios competían, qué decisión tomaste y cómo comprobaste el resultado. Identifica el caso como una simulación académica.

## 2.4.3 Estrategias de release

1. Integra los cambios revisados y actualiza main. Abre la página y repite sus recorridos principales.
2. Actualiza CHANGELOG.md con las funciones que efectivamente se incluyen y registra ese cambio en Git antes de etiquetar.
3. Revisa las etiquetas existentes con `git tag --list`. Para una primera versión académica se propone v0.1.0; si ya existe, elige una nueva versión y adapta los siguientes comandos.

```sh
git switch main
git pull --ff-only origin main
git tag -a v0.1.0 -m "Primera version academica de NextGen Fitness"
git show v0.1.0 --no-patch
git push origin v0.1.0
```

4. En GitHub abre Releases, selecciona Draft a new release y elige la etiqueta creada. Confirma que apunta al commit que revisaste [8].
5. Describe las funciones, las pruebas y las limitaciones de la versión. Para esta etapa académica puedes identificarla como pre-release. Publica cuando esté lista.
6. Guarda E15 con la etiqueta y E16 con la release. Explica por qué elegiste la versión y cómo el changelog facilita identificar sus cambios.

## 2.5.1 Herramientas en desarrollo colaborativo

### Canal de comunicación en Slack

1. Abre el espacio de trabajo del equipo o crea uno para el curso.
2. Crea un canal llamado nextgen-fitness y añade a los participantes reales.
3. Comparte un avance concreto con el enlace del pull request o issue al que corresponde. El mensaje debe reflejar una actividad realizada.
4. Guarda E17 mostrando el canal y el avance, sin conversaciones ajenas al trabajo.

### Integración con GitHub

1. Una persona con permisos instala la aplicación oficial de GitHub en el espacio de Slack y concede acceso al repositorio seleccionado [9].
2. Conecta su cuenta de GitHub siguiendo el mensaje de la aplicación en Slack.
3. En el canal utiliza los comandos de la integración:

```text
/invite @github
/github subscribe Xavieremi/Gym-NextGenFitness.
/github subscribe list
```

4. Comprueba una notificación producida por un evento real, como la apertura de un pull request. Guarda E18 con la suscripción y la notificación [10].
5. Describe qué evento se notificó y cómo ayudó a coordinar al equipo.

## 2.5.2 Herramientas de documentación compartida

1. En Google Docs crea Bitácora de Proyecto NextGen Fitness. También puedes usar la herramienta compartida aceptada por tu curso.
2. Desde Compartir añade las cuentas de los integrantes con el nivel Editor que necesiten para registrar sus avances [11].
3. Usa las columnas fecha, responsable, tarea, estado, resultado y evidencia. La bitácora incluida en el repositorio aporta los primeros registros reales.
4. Cada persona añade sus actividades. Conserva los enlaces a commits, pull requests y tarjetas.
5. Añade un comentario útil sobre un registro y recoge su respuesta. Guarda E19 con permisos y E20 con una entrada y su retroalimentación.
6. En el informe explica cómo la bitácora permite seguir el avance y evitar que las decisiones queden solo en conversaciones.

## 2.5.3 Coordinación de tareas y reuniones

1. En Google Calendar crea el evento Revisión de avance NextGen Fitness.
2. Define fecha y hora acordadas. Configura la zona America/Lima y una recurrencia semanal con fecha de finalización [12].
3. Añade las cuentas reales de los participantes y agrega Google Meet desde la opción de videoconferencia [13].
4. Incluye una agenda breve: avance, bloqueos y siguientes tareas. Guarda el evento y conserva E21.
5. Realiza la reunión y registra sus acuerdos en un documento compartido. Usa la estructura de ACUERDOS.md: asistentes, decisiones, responsables y plazos.
6. Enlaza las tareas acordadas con el tablero y conserva E22 del acta de la sesión realizada.

La captura del calendario demuestra la programación. El acta demuestra las decisiones tomadas durante la reunión; son evidencias diferentes.

## 2.6.1 Uso de tableros ágiles

### Tablero en Trello

1. Crea un tablero llamado NextGen Fitness Entregable II en el espacio del equipo [14].
2. Crea las listas Por hacer, En proceso y Terminado.
3. Añade tarjetas para tareas concretas del proyecto. Puedes comenzar con revisar la página, documentar clonación, practicar el conflicto, preparar la release y completar las evidencias.
4. Define un criterio de finalización para cada tarjeta; por ejemplo, la clonación termina cuando existe una copia local y se adjunta su captura.
5. Mueve las tarjetas conforme se realicen las tareas y guarda E23. El tablero debe mostrar el avance real.

### Tablero en GitHub Projects

1. Desde tu perfil de GitHub abre Projects y New project. Elige la vista Board y nómbralo NextGen Fitness [15].
2. Comprueba los estados Todo, In Progress y Done.
3. Crea issues en el repositorio para las tareas que vas a ejecutar. Incluye objetivo, criterio de aceptación y evidencia esperada.
4. En el proyecto, añade los issues mediante sus enlaces. Añade también el pull request inicial o el de tu avance.
5. Actualiza los estados cuando corresponda. Guarda E24 con las tarjetas enlazadas y explica cómo relacionan la planificación con el repositorio.

## 2.6.2 Gestión de responsabilidades

1. Define las responsabilidades del trabajo: interfaz, pruebas, documentación y coordinación. Asigna personas que realmente participen.
2. En cada tarjeta registra responsable, fecha de entrega y resultado esperado. En GitHub utiliza Assignees para cuentas con acceso.
3. Crea etiquetas de prioridad: alta en rojo, media en amarillo y baja en verde. El color acompaña el nombre escrito.
4. Aplica una prioridad a cada tarea y revisa los plazos en la reunión semanal.
5. Divide tareas grandes en resultados verificables. Por ejemplo, separa probar filtros, probar reservas y redactar los resultados.
6. Guarda E25 con una tarjeta que muestre responsable, fecha, prioridad y criterio de aceptación.

Si el trabajo es individual, registra a Xavieremi como responsable y diferencia las funciones asumidas. No presentes roles de una misma persona como integrantes distintos.

## 2.6.3 Productividad y mejora continua

### Medir una semana de trabajo

1. Al comenzar el periodo registra las tareas comprometidas y la fecha de corte. Define terminado como un resultado revisado con evidencia.
2. Al finalizar cuenta cuántas de esas tareas se completaron. Calcula cumplimiento como tareas planificadas completadas dividido entre tareas planificadas, multiplicado por cien.
3. Ejemplo de cálculo: 4 completadas de 5 planificadas equivalen a 80 por ciento. Este ejemplo no es una medición del proyecto.
4. Cuenta por separado las tareas añadidas durante la semana y las que quedaron pendientes. Explica las desviaciones en lugar de modificar el plan inicial para mejorar el porcentaje.
5. Guarda E26 con los conteos y su relación con el tablero. Si el plan contiene cero tareas, indica que el porcentaje no aplica.

### Retrospectiva y mejora del flujo

1. Reúnete al cierre del periodo y registra qué funcionó, qué bloqueó el avance y qué cambiará en la siguiente semana.
2. Define una acción concreta con responsable y fecha; por ejemplo, revisar los pull requests antes del cierre semanal. Conserva E27.
3. En GitHub Projects entra al menú del proyecto y a Workflows. Revisa la automatización que marca Done cuando se cierra un issue [16].
4. Actívala si está desactivada. Prueba el flujo con una tarea realmente terminada que ya esté en el proyecto y verifica el cambio automático de estado.
5. Guarda E28 con la configuración y el resultado. Si tu docente requiere específicamente GitHub Actions o Zapier, acuerda la automatización correspondiente antes de sustituirla por el flujo integrado de Projects.
6. Reparte el siguiente periodo considerando los pendientes y la carga de cada participante.

## Armar el informe y revisar la entrega

1. Utiliza una portada con tus datos reales, curso, docente, sección y fecha.
2. En la introducción explica el objetivo académico y el alcance de la página NextGen Fitness.
3. Conserva los once apartados de esta guía en el desarrollo. Dentro de cada uno describe lo ejecutado, el resultado y la evidencia que lo demuestra.
4. Numera las figuras, escribe una explicación debajo de cada captura y enlaza commits o pull requests cuando corresponda.
5. En conclusiones recoge lo aprendido y las mejoras sustentadas en la práctica. Evita afirmar que hubo colaboración, una reunión o una release si todavía están pendientes.
6. Añade referencias y anexos. Revisa que cada captura sea legible y que los enlaces abran con los permisos acordados con el docente.

## Referencias

[1] Guía proporcionada del curso Herramientas de Desarrollo Entregable II, apartados 2.3.1 a 2.6.3.

[2] GitHub Docs. Getting changes from a remote repository. https://docs.github.com/en/get-started/using-git/getting-changes-from-a-remote-repository

[3] GitHub Docs. Inviting collaborators to a personal repository. https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/repository-access-and-collaboration/inviting-collaborators-to-a-personal-repository

[4] GitHub Docs. Permission levels for a personal account repository. https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/repository-access-and-collaboration/permission-levels-for-a-personal-account-repository

[5] GitHub Docs. Fork a repository. https://docs.github.com/en/pull-requests/how-tos/work-with-forks/fork-a-repo

[6] GitHub Docs. Reviewing proposed changes in a pull request. https://docs.github.com/en/pull-requests/how-tos/review-pull-requests/reviewing-proposed-changes-in-a-pull-request

[7] GitHub Docs. Resolving a merge conflict using the command line. https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/resolving-a-merge-conflict-using-the-command-line

[8] GitHub Docs. Managing releases in a repository. https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository

[9] GitHub Docs. Integrating GitHub with Slack. https://docs.github.com/en/integrations/how-tos/slack/integrate-github-with-slack

[10] GitHub Docs. Using GitHub in Slack. https://docs.github.com/en/integrations/how-tos/slack/use-github-in-slack

[11] Google Workspace Learning Center. Document sharing basics. https://support.google.com/a/users/answer/9305685

[12] Google Calendar Help. Create a recurring event. https://support.google.com/calendar/answer/37115

[13] Google Calendar Help. Add or remove a video conference. https://support.google.com/calendar/answer/9896550

[14] Atlassian Support. Create a board in Trello. https://support.atlassian.com/trello/docs/creating-a-new-board/

[15] GitHub Docs. Quickstart for Projects. https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/quickstart-for-projects

[16] GitHub Docs. Using the built-in automations. https://docs.github.com/en/issues/planning-and-tracking-with-projects/automating-your-project/using-the-built-in-automations
