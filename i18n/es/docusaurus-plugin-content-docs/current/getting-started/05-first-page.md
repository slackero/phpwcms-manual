---
title: "Crear tu primera página"
description: "Recorre la creación de un nivel de estructura, un artículo y contenido, y después previsualiza y publica la página."
sidebar_position: 5
---

# Crear tu primera página

Este tutorial te guía por el flujo de trabajo completo del editor con un ejemplo pequeño: añades una sección nueva al sitio, escribes un artículo, lo publicas y compruebas el resultado en el frontend.

## Qué vas a hacer {/* #what-you-will-do */}
- Crear un nivel de estructura llamado **News**.
- Crear un artículo dentro de él.
- Añadir una parte de contenido con texto.
- Previsualizar la página y publicarla.

## Antes de empezar {/* #before-you-start */}
- Has iniciado sesión en el backend con una cuenta de usuario que puede editar artículos. Consulta [Iniciar sesión en el backend](02-login.md).
- La cuenta tiene permisos para artículos y niveles de estructura.

## 1. Crear un nivel de estructura {/* #1-create-a-structure-level */}
1. Abre **Articles** en el menú principal y elige **Article center**.
2. Haz clic en **Actions** en la fila **Home** y elige **Insert structure level**.
3. Rellena **Category title** con `News`.
4. Haz clic en **Save & close**.

El nuevo nivel aparece en el árbol de estructura debajo de la página de inicio.

![Árbol de estructura con el nuevo nivel News debajo de Home](/img/manual/es/structure-tree/01-structure-tree.webp)

## 2. Crear un artículo {/* #2-create-an-article */}
1. Haz clic en **Actions** en la fila **News** y elige **Create new article**.
2. El formulario **Article basis information** se abre en la pestaña **Content**.
3. Rellena **Article title** con `Welcome to our news`.
4. Opcional: rellena **Subtitle** y **Article alias**.
5. Haz clic en **Create** para guardar el artículo y quedarte en el formulario.

![Formulario de nuevo artículo en la pestaña Content con el nivel News preseleccionado](/img/manual/es/create-article/01-article-basis.webp)

## 3. Añadir contenido {/* #3-add-content */}
1. Cierra el formulario del artículo con **Save & close** y vuelve a abrir el artículo desde **Article center** con el botón del lápiz de su fila.
2. En **Add new content part**, elige un tipo de contenido en la lista desplegable, por ejemplo **Plain text** o **Text w/image**, y haz clic en **Add new content part**.
3. Introduce tu texto en el formulario de la parte de contenido.
4. Haz clic en **Save & close**.

La parte de contenido aparece ahora en la pila de partes de contenido del artículo.

![Artículo con una parte de contenido en el bloque Main column](/img/manual/es/edit-and-publish/01-article-stack.webp)

## 4. Previsualizar y publicar {/* #4-preview-and-publish */}
1. Haz clic en **Preview** en la cabecera del artículo para abrir el artículo en el frontend.
2. Para publicarlo, haz clic en el botón del lápiz junto al título del artículo para volver a abrir los datos básicos.
3. Cambia a la pestaña **Settings** y asegúrate de que **Active** está activado.
4. Opcional: define una fecha **From** para programar el inicio, o una fecha **Ends** para ocultar el artículo más adelante.
5. Haz clic en **Save & close**.

La página ahora es visible para los visitantes en el nivel **News**.

:::tip
Vuelve a abrir el árbol de estructura y haz clic en el nombre del nivel para comprobarlo en el frontend. El nivel y sus artículos aparecen en cuanto el nivel está activo.
:::

## Lo que has aprendido {/* #what-you-learned */}
- Los niveles de estructura organizan el sitio y contienen artículos.
- Un artículo tiene datos básicos, imágenes, metadatos y ajustes, además de una pila de partes de contenido.
- El interruptor **Active** de los ajustes del artículo controla si los visitantes ven el artículo.
- **Preview** muestra el resultado sin salir del backend.

## Próximos pasos {/* #next-steps */}
- Aprende los términos en profundidad: [Cómo funciona phpwcms](04-concepts.md).
- Añade imágenes y archivos: [Subir archivos](../editor/files-images/02-upload-files.md).
- Explora todos los tipos de partes de contenido: [Partes de contenido](../editor/content-parts/index.md).
- Edita, mueve y ordena artículos: [Editar y publicar un artículo](../editor/articles/02-edit-and-publish.md), [Mover y ordenar](../editor/articles/03-move-and-sort.md).
