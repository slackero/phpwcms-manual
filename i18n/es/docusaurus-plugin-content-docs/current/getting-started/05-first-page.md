---
title: "Crear tu primera página"
description: "Recorre la creación de un nivel de estructura, un artículo y contenido, y después previsualiza y publica la página."
sidebar_position: 5
---

# Crear tu primera página

Este tutorial te guía por el flujo de trabajo completo del editor con un ejemplo pequeño: añades una sección nueva al sitio, escribes un artículo, lo publicas y compruebas el resultado en el frontend.

## Qué vas a hacer {/* #what-you-will-do */}
- Crear un nivel de estructura llamado **Noticias**.
- Crear un artículo dentro de él.
- Añadir una parte de contenido con texto.
- Previsualizar la página y publicarla.

## Antes de empezar {/* #before-you-start */}
- Has iniciado sesión en el backend con una cuenta de usuario que puede editar artículos. Consulta [Iniciar sesión en el backend](02-login.md).
- La cuenta tiene permisos para artículos y niveles de estructura.

## 1. Crear un nivel de estructura {/* #1-create-a-structure-level */}
1. Abre **Artículos** en el menú principal y elige **Centro de artículos**.
2. Haz clic en **Acciones** en la fila **Home** y elige **Insertar nivel de estructura**.
3. Rellena **Título de la categoría** con `News`.
4. Haz clic en **Guardar & cerrar**.

El nuevo nivel aparece en el árbol de estructura debajo de la página de inicio.

![Árbol de estructura con el nuevo nivel News debajo de Home](/img/manual/es/structure-tree/01-structure-tree.webp)

## 2. Crear un artículo {/* #2-create-an-article */}
1. Haz clic en **Acciones** en la fila **Noticias** y elige **Crear nuevo artículo**.
2. El formulario **Información sobre el artículo** se abre en la pestaña **Contenido**.
3. Rellena **Título del artículo** con `Welcome to our news`.
4. Opcional: rellena **Subtítulo** y **Alias de artículo**.
5. Haz clic en **Crear contenido** para guardar el artículo y quedarte en el formulario.

![Formulario de nuevo artículo en la pestaña Content con el nivel News preseleccionado](/img/manual/es/create-article/01-article-basis.webp)

## 3. Añadir contenido {/* #3-add-content */}
1. Cierra el formulario del artículo con **Guardar & cerrar** y vuelve a abrir el artículo desde **Centro de artículos** con el botón del lápiz de su fila.
2. En **Añadir nueva parte de contenido**, elige un tipo de contenido en la lista desplegable, por ejemplo **Texto simple** o **Text c/imagen**, y haz clic en **Añadir nueva parte de contenido**.
3. Introduce tu texto en el formulario de la parte de contenido.
4. Haz clic en **Guardar & cerrar**.

La parte de contenido aparece ahora en la pila de partes de contenido del artículo.

![Artículo con una parte de contenido en el bloque Main column](/img/manual/es/edit-and-publish/01-article-stack.webp)

## 4. Previsualizar y publicar {/* #4-preview-and-publish */}
1. Haz clic en **Vista previa** en la cabecera del artículo para abrir el artículo en el frontend.
2. Para publicarlo, haz clic en el botón del lápiz junto al título del artículo para volver a abrir los datos básicos.
3. Cambia a la pestaña **Configuración** y asegúrate de que **Activo** está activado.
4. Opcional: define una fecha **De** para programar el inicio, o una fecha **Termina** para ocultar el artículo más adelante.
5. Haz clic en **Guardar & cerrar**.

La página ahora es visible para los visitantes en el nivel **Noticias**.

:::tip
Vuelve a abrir el árbol de estructura y haz clic en el nombre del nivel para comprobarlo en el frontend. El nivel y sus artículos aparecen en cuanto el nivel está activo.
:::

## Lo que has aprendido {/* #what-you-learned */}
- Los niveles de estructura organizan el sitio y contienen artículos.
- Un artículo tiene datos básicos, imágenes, metadatos y ajustes, además de una pila de partes de contenido.
- El interruptor **Activo** de los ajustes del artículo controla si los visitantes ven el artículo.
- **Vista previa** muestra el resultado sin salir del backend.

## Próximos pasos {/* #next-steps */}
- Aprende los términos en profundidad: [Cómo funciona phpwcms](04-concepts.md).
- Añade imágenes y archivos: [Subir archivos](../editor/files-images/02-upload-files.md).
- Explora todos los tipos de partes de contenido: [Partes de contenido](../editor/content-parts/index.md).
- Edita, mueve y ordena artículos: [Editar y publicar un artículo](../editor/articles/02-edit-and-publish.md), [Mover y ordenar](../editor/articles/03-move-and-sort.md).
