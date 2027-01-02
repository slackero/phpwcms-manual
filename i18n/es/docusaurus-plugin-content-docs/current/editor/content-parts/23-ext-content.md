---
title: Contenido externo
description: Incluye el contenido de un archivo de página local o de una dirección web remota en un artículo.
sidebar_position: 23
---

# Contenido externo

Usa la parte de contenido **Contenido ext.** para incorporar al artículo el contenido de un archivo o de una dirección web. Puedes elegir un archivo de los archivos de página o introducir una ruta o URL personalizada.

![Formulario de la parte de contenido Ext. content](/img/manual/es/ext-content/01-editor.webp)

## Añadir esta parte de contenido {/* #add-this-content-part */}

1. Abre **Artículos** en el menú principal y elige **Centro de artículos**.
2. Despliega el nivel y haz clic en el botón de lápiz de la fila del artículo.
3. Elige el tipo de contenido en la lista desplegable y haz clic en **Añadir nueva parte de contenido**.
4. Rellena el formulario y haz clic en **Guardar & cerrar**.

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| File from structure | Usa el archivo que elegiste en la lista de archivos de abajo. |
| Custom path/file or URL | Usa la ruta o dirección web escrita en el campo de texto junto a los botones de opción. |
| File/URL | Campo de texto para la ruta personalizada o dirección web. Introduce una ruta de archivo o una URL completa, por ejemplo `https://example.com/page.html`. |
| Select file | Lista de archivos de página disponibles. Haz clic en un botón de opción para elegir un archivo. Los archivos aceptados son archivos HTML, de texto, de plantilla y PHP. |

## Configurar el origen {/* #configure-the-source */}

1. Elige **Archivo desde la estructura** para usar un archivo de la lista de archivos de página.
2. Haz clic en el botón de opción junto a un archivo en **Seleccionar archivo**. El archivo seleccionado se almacena directamente; el campo **Archivo/URL** no se usa en este modo.
3. O elige **Ruta/archivo personalizado o URL** y escribe una ruta o dirección web en el campo **Archivo/URL**.
4. Haz clic en **Guardar & cerrar**.

## Notas {/* #notes */}

:::note
El texto de una dirección web remota se limpia antes de la salida. Se eliminan scripts, estilos, manejadores de eventos y elementos desconocidos. Los enlaces e imágenes siguen funcionando porque las direcciones relativas se vuelven absolutas.
:::

:::note
El HTML de una página remota muestra solo el contenido entre las etiquetas body, no la página circundante.
:::

:::note
La parte de contenido no tiene plantilla. El texto incluido se muestra tal cual después de la limpieza.
:::

:::note
Los archivos de texto plano se codifican como HTML cuando se muestran como texto. Los saltos de línea no se convierten, así que se contraen en una sola línea.
:::

:::note
Los archivos HTML muestran el contenido entre las etiquetas body. El marcado sin etiqueta body se muestra tal cual.
:::

:::note
El título y el subtítulo de la parte de contenido se muestran encima del contenido incluido como en otras partes de contenido.
:::

:::note
Edita o reemplaza un archivo de página en el origen. La parte de contenido no copia el archivo al artículo.
:::

:::tip
Añade `CACHE=seconds` como segunda palabra separada por espacios después de una dirección web para almacenar el contenido obtenido durante ese número de segundos, por ejemplo `https://example.com/page.html CACHE=3600`.
:::

:::tip
La parte de contenido muestra el mismo archivo en cada solicitud de página. Usa la opción de caché en modo de URL manual para reducir las solicitudes remotas.
:::

:::warning
En modo **Ruta/archivo personalizado o URL**, la dirección se comprueba al guardar. Una dirección mal formada o que no usa HTTP o HTTPS se rechaza y el campo se vacía. Una dirección válida que no se puede alcanzar se conserva.
:::

:::warning
Solo se aceptan archivos dentro de la carpeta de archivos de página. Una ruta que sale de esta carpeta se vacía al guardar.
:::

:::warning
Cuando la instalación no permite PHP en línea, los archivos PHP locales se muestran como texto plano en lugar de ejecutarse. Un aviso debajo de la lista de archivos lo recuerda.
:::

:::warning
Contacta con el administrador cuando se rechace una dirección web remota. La instalación puede bloquear contenido remoto.
:::

## Véase también {/* #see-also */}

- [HTML](02-html.md)
- [Código](04-code.md)
- [Texto plano](00-plaintext.md)
