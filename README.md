# Task Manager

## 1. Descripción

Task Manager es una aplicación web sencilla para crear y manejar una lista de tareas. Está hecha con HTML, CSS y JavaScript, sin librerías externas. Las tareas se guardan en el navegador (con `localStorage`), así que no se pierden al recargar la página.

## 2. Funcionalidades

- Crear una tarea con un **título** (obligatorio) y una **descripción** (opcional).
- Agregar la tarea con el botón **Agregar** o pulsando la tecla **Enter** en el campo del título.
- Avisar con un mensaje si intentas crear o guardar una tarea sin título.
- Marcar una tarea como completada con su casilla. La tarea completada se muestra tachada.
- Editar el título y la descripción de una tarea en una ventana emergente.
  - **Enter** guarda los cambios y **Escape** los cancela.
  - Hacer clic fuera de la ventana también la cierra sin guardar.
- Eliminar una tarea con el botón **Eliminar**.
- Guardar todas las tareas en el navegador, para que sigan ahí al volver a abrir la página.
- Adaptarse a pantallas pequeñas, como las de un móvil.

## 3. Cómo instalarlo

No necesitas instalar programas ni dependencias. Solo un navegador web.

1. Descarga el proyecto. Si tienes Git, ejecuta:
   ```bash
   git clone https://github.com/devmartingranja/diplomado-ia-3.git
   ```
   Si no tienes Git, descárgalo como archivo ZIP desde GitHub y descomprímelo.
2. Entra en la carpeta del proyecto:
   ```bash
   cd diplomado-ia-3
   ```
3. Abre el archivo `index.html` con tu navegador (por ejemplo, con doble clic).

Versión publicada en internet: [POR COMPLETAR]

## 4. Cómo usarlo

1. Escribe el título de la tarea en el campo **"Título de la tarea (requerido)"**.
2. Si quieres, escribe una descripción en el campo **"Descripción (opcional)"**.
3. Pulsa el botón **Agregar** (o la tecla **Enter** en el campo del título). La tarea aparece en la lista.
4. Para marcar una tarea como hecha, haz clic en la casilla de la izquierda. Vuelve a hacer clic para desmarcarla.
5. Para cambiar una tarea, pulsa **Editar**, modifica el título o la descripción y pulsa **Guardar**. Pulsa **Cancelar** si no quieres guardar los cambios.
6. Para borrar una tarea, pulsa **Eliminar**.

> Nota: las tareas se guardan solo en el navegador que estás usando. Si abres la aplicación en otro navegador u otro equipo, no verás las mismas tareas.

## 5. Estructura del proyecto

| Archivo | Para qué sirve |
| --- | --- |
| `index.html` | La página principal. Contiene el título, los campos para escribir la tarea, el botón **Agregar** y la lista de tareas. |
| `styles.css` | Los estilos: colores, tamaños, animaciones y el diseño para pantallas pequeñas. |
| `script.js` | La lógica de la aplicación: crear, mostrar, completar, editar y eliminar tareas, y guardarlas en el navegador. |
| `README.md` | Este documento, con la explicación del proyecto. |
| `.github/workflows/deploy-pages.yml` | Publica la aplicación en GitHub Pages de forma automática cuando hay cambios en las ramas `master`, `beta` o `development`. Cada rama se publica en su propia carpeta: `prod`, `beta` y `dev`. |
| `.vscode/settings.json` | Configuración del editor VS Code con instrucciones para generar los mensajes de commit con GitHub Copilot. |
