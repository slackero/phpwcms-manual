---
title: Reproductor multimedia HTML5/Flash
description: Reproduce vídeo o audio con un reproductor multimedia que admite varias fuentes de formato y una alternativa Flash opcional.
sidebar_position: 13
---

# Reproductor multimedia HTML5/Flash

Usa la parte de contenido **Reproductor multimedia HTML5/Flash** para añadir un reproductor multimedia de vídeo o audio. Puedes añadir un archivo de origen por cada formato para que el reproductor funcione en más navegadores, y definir una imagen de portada, subtítulos, marcadores y el comportamiento del reproductor.

## Añadir esta parte de contenido {/* #add-this-content-part */}

1. Abre **Artículos** en el menú principal y elige **Centro de artículos**.
2. Despliega el nivel y haz clic en el botón de lápiz de la fila del artículo.
3. Elige el tipo de contenido en la lista desplegable y haz clic en **Añadir nueva parte de contenido**.
4. Rellena el formulario y haz clic en **Guardar & cerrar**.

![Formulario de la parte de contenido HTML5/Flash media player con fuentes de formato y ajustes del reproductor](/img/manual/es/flashplayer/01-editor.webp)

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Template | Selecciona la plantilla de la salida del reproductor. La opción **Estándar** usa la plantilla del conjunto de plantillas activo. |
| Player size | Elige un tamaño predefinido o introduce **Ancho** y **Altura** en píxeles. Los preajustes cubren desde 240p hasta 4k y formatos 21:9. |
| HTML5 H.264 | Añade un archivo o URL de origen para formatos de vídeo y audio H.264, como MP4, MOV, M4A o MP3. |
| HTML5 WebM | Añade un archivo o URL de origen en formato WebM. |
| HTML5 Ogg | Añade un archivo o URL de origen en formato Ogg, como OGV u OGA. |
| Flash | Añade un archivo o URL de origen alternativo. Acepta formatos de medio e imagen como MP4, MP3, FLV, SWF, JPG o PNG. |
| Caption | Añade un texto que aparece con el reproductor donde lo coloca la plantilla. |
| Link | Añade una URL y, como segunda palabra, un destino para el enlace del pie de foto. |
| Thumbnail | Selecciona una imagen de portada que aparece antes de la reproducción. |
| Markers | Añade una línea por marcador. Las partes están separadas por barras: `time \| text \| overlay text \| css class`. El tiempo está en segundos, por ejemplo `10.5`. |
| HTML5 only | Muestra un reproductor HTML5 simple sin el script Video.js y sin alternativa Flash. |
| Audio only | Muestra un reproductor de audio y trata las fuentes como archivos de audio. |
| Autostart | Inicia la reproducción en cuanto se carga la página. |
| Loop | Repite el medio cuando termina. |
| Hide HTML5 download button | Oculta el botón de descarga en los controles del reproductor. |
| Preload | Define cómo carga el navegador el medio: **Automático (Sistema)**, **Metadata** u **Desactivado**. |
| Skin HTML5 | Elige el estilo de los controles del reproductor HTML5. |
| Controlbar | Elige **Estándar**, **Ocultar** o **Sobre** para la barra de controles. **Ocultar** oculta la barra. |
| Volume | Define el volumen inicial de 0 a 100. El valor 0 inicia el reproductor silenciado. |
| Background color (HEX) | Define el color de fondo de la barra de controles de Flash. |
| Foreground color (HEX) | Define el color del texto y los iconos de la barra de controles de Flash. |
| Watermark (URL) | Añade una imagen de logotipo para el reproductor Flash como superposición. |

## Notas {/* #notes */}

:::note
Añade tantas fuentes de formato como necesiten tus navegadores. El reproductor elige una fuente que el navegador del visitante pueda reproducir.
:::

:::note
Usa **Miniatura** para mostrar una imagen de vista previa antes de la reproducción. Un origen con extensión de imagen cancela la imagen de portada.
:::

:::note
Las opciones **Flash**, **Color de fondo**, **Color de primer plano** y **Marca de agua** solo afectan a la alternativa Flash. Con **Solo HTML5** activado, se ignoran.
:::

:::note
Los marcadores saltan a un tiempo en segundos. Un enlace puede saltar a una posición del reproductor con el parámetro de URL `?fmp=<content part ID>-<seconds>`.
:::

:::note
Define **Solo audio** para MP3 y otros archivos de audio para que el navegador trate la fuente como audio.
:::

:::tip
Para un único archivo multimedia simple, usa **Multimedia**.
:::

:::warning
Los archivos del centro de archivos se reproducen mediante el enlace de descarga del archivo. Asegúrate de que el archivo sea público y esté activo.
:::

## Véase también {/* #see-also */}

- [Multimedia](12-multimedia.md)
- [Centro de archivos](../files-images/01-file-center.md)
- [Editar y publicar un artículo](../articles/02-edit-and-publish.md)
