---
title: Multimedia
description: Incrusta un archivo de vídeo, audio o Flash del centro de archivos o de una URL externa.
sidebar_position: 12
---

# Multimedia

Usa la parte de contenido **Multimedia** para insertar un archivo de vídeo o audio en un artículo desde el centro de archivos o una URL externa. Puedes definir el tipo de reproductor, el tamaño y la posición, y añadir una imagen y un texto alternativos.

## Añadir esta parte de contenido {/* #add-this-content-part */}

1. Abre **Artículos** en el menú principal y elige **Centro de artículos**.
2. Despliega el nivel y haz clic en el botón de lápiz de la fila del artículo.
3. Elige el tipo de contenido en la lista desplegable y haz clic en **Añadir nueva parte de contenido**.
4. Rellena el formulario y haz clic en **Guardar & cerrar**.

![Formulario de la parte de contenido Multimedia con opciones de tipo de medio, reproductor y origen](/img/manual/es/multimedia/01-editor.webp)

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Template | Selecciona la plantilla de la salida del reproductor. La opción **Estándar** usa la plantilla del conjunto de plantillas activo. |
| Media type | Elige **Flash (obsoleto)**, **Audio** o **Flash**. Elegir **Flash** cambia el reproductor a **Flash Plugin**. Elegir **Flash (obsoleto)** o **Audio** vuelve a poner el reproductor en un reproductor HTML5. |
| Player | Elige **Quicktime**, **RealPlayer**, **MediaPlayer** o **Flash Plugin**. Los tres primeros muestran el medio en un reproductor HTML5. **Flash Plugin** usa un objeto Flash. |
| Show control bar | Muestra los controles del reproductor. |
| Autoplay | Inicia la reproducción en cuanto se carga la página. |
| Flash transparent | Muestra el fondo de Flash transparente en lugar de opaco. Esta opción solo se aplica a Flash. |
| Source | Elige **Interno** y selecciona un archivo del centro de archivos, o elige **Externo** e introduce una URL completa. |
| Position | Coloca el reproductor en la parte superior izquierda, superior centrada, superior derecha, flotando a la izquierda o flotando a la derecha del flujo del artículo. |
| Width | Define el ancho del reproductor en píxeles. |
| Height | Define la altura del reproductor en píxeles. |
| Alt. image | Selecciona una imagen que aparece como contenido alternativo dentro del reproductor. |
| Alt. text | Añade un texto que aparece debajo de la imagen alternativa. |

## Notas {/* #notes */}

:::note
Un archivo multimedia del centro de archivos se reproduce desde el archivo de archivos. Comprueba que el archivo esté disponible allí.
:::

:::note
Elegir **Flash** cambia el reproductor a **Flash Plugin**. Para usar de nuevo un reproductor HTML5, elige **Flash (obsoleto)** o **Audio**.
:::

:::note
**Mostrar la barra de control** añade botones de reproducir y pausar al reproductor HTML5. Desactívalo para un reproductor sin controles.
:::

:::note
Usa los botones de tamaño predefinido para rellenar tamaños comunes, o introduce **Ancho** y **Altura** manualmente. El botón de borrar vacía ambos campos.
:::

:::note
**Imagen alt.** y **Texto alt.** se muestran mientras se carga el medio y en navegadores que no pueden reproducir el archivo.
:::

:::note
**Flash transparente** deja que el fondo de la página se vea a través del reproductor Flash, por ejemplo detrás de vídeo transparente.
:::

:::note
Solo cabe un archivo multimedia en esta parte de contenido. Para un reproductor con varias fuentes de formato, usa **Reproductor multimedia HTML5/Flash**.
:::

:::tip
Para un solo archivo MP3 o de vídeo sin opciones adicionales, esta parte de contenido es suficiente.
:::

:::warning
Una URL externa se usa antes que un archivo interno cuando ambos están definidos.
:::

:::warning
Los archivos internos deben ser públicos y estar activos en el centro de archivos. Los archivos que requieren inicio de sesión en el frontend solo se reproducen para visitantes autenticados.
:::

:::warning
**Autoplay** inicia el medio al cargar la página. Muchos navegadores bloquean la reproducción automática con sonido hasta que el visitante interactúa con la página.
:::

:::warning
Si no hay ninguna fuente de medio definida, solo se muestran el título y el subtítulo de la parte de contenido.
:::

## Véase también {/* #see-also */}

- [Reproductor multimedia HTML5/Flash](13-flashplayer.md)
- [Centro de archivos](../files-images/01-file-center.md)
- [Editar y publicar un artículo](../articles/02-edit-and-publish.md)
