---
title: Subir archivos
description: Sube un archivo individual con su título, descripción, derechos de autor, texto alternativo, etiquetas y ajustes de estado.
sidebar_position: 2
---

# Subir archivos

Usa el formulario de subida para añadir un archivo individual a una carpeta del centro de archivos y describirlo directamente. El archivo almacenado obtiene una entrada en la lista de archivos con todos los metadatos que introduzcas aquí.

## Antes de empezar {/* #before-you-start */}

- Has iniciado sesión en el backend con acceso a **Archivos** en el menú principal. Consulta [Iniciar sesión en el backend](../../getting-started/02-login.md).

![Formulario de subida con directorio, selección de archivo, campos de metadatos e interruptores de estado](/img/manual/es/upload-files/01-upload-form.webp)

1. Abre **Archivos** en el menú principal y elige **Centro de archivos**.
2. Haz clic en el botón de subida de la barra de herramientas de **Privados** para subir al directorio raíz, o abre el menú de acciones de una carpeta y elige **Subir archivo a la carpeta**.
3. Elige el destino en **Carpeta** y selecciona el archivo en **Subir**.
4. Rellena los metadatos, comprueba los interruptores de estado y haz clic en **Subir archivos**.
5. Haz clic en **Cerrar** para volver a la lista de archivos sin subir.

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Directory | Carpeta de destino de la subida. **Directorio raíz** es el nivel base de tus archivos privados. |
| Upload | El archivo que se sube. Subes un archivo por envío. |
| IPTC data | La casilla **Utilizar para el título, derechos de autor, etc. mientras aún no esté configurado** rellena título, descripción, derechos de autor y texto alternativo a partir de los datos IPTC de una imagen, pero solo en los campos que siguen vacíos. |
| Title (attribute) | Título del archivo y atributo title para archivos mostrados en partes de contenido. |
| Description | Descripción más larga del archivo. |
| Copyright | Nota de derechos de autor para el archivo. |
| Alternative text | Texto alternativo para imágenes. |
| Keywords | Categorías de palabras clave predefinidas. Una categoría marcada **Obligatorio (debe seleccionar al menos un archivo)** necesita un valor seleccionado. |
| Additional | Línea corta de información adicional para el archivo. |
| Tags | Etiquetas libres para el archivo. Introduce un término y confírmalo con la tecla de tabulación; se sugieren las etiquetas existentes. |
| Sorting | Valor de ordenación dentro de la carpeta. Los archivos con el mismo valor se ordenan por nombre. |
| Status | Interruptores **Activo**, **Descarga asegurada de frontend solamente**, **Público** y **Permitir descarga en la galería**. |
| Replace eponymous files | Cuando existe un archivo activo con el mismo nombre en la carpeta de destino, la subida reemplaza su contenido y conserva el ID y el enlace del archivo. |

Los interruptores funcionan así:

- **Activo** hace visible el archivo en los listados. Los archivos inactivos permanecen en el centro de archivos pero no se ofrecen.
- **Público** muestra el archivo en la lista de archivos públicos y lo pone a disposición de otros usuarios del backend.
- **Descarga asegurada de frontend solamente** restringe las descargas del frontend a los visitantes que han iniciado sesión.
- **Permitir descarga en la galería** marca el archivo para el manejo de descargas en galerías.
- **Reemplazar archivos homónimos** reemplaza el contenido de un archivo con el mismo nombre en lugar de añadir un segundo archivo. La subida antigua se marca como archivo reemplazado y no aparece en la papelera. Un superadministrador elimina los archivos reemplazados con **Sistema** → **Mover archivos marcados para eliminar**. Se borran las miniaturas en caché del archivo reemplazado.

## Palabras clave frente a etiquetas {/* #keywords-versus-tags */}

El formulario tiene dos campos que parecen similares pero funcionan de forma distinta:

| Campo | Tipo | Origen |
| --- | --- | --- |
| **Palabras clave** | Categorías predefinidas, un selector por categoría con claves fijas | Definidas por un administrador en **Administración → Categorías de archivos** |
| **Etiquetas** | Términos libres separados por comas | Escritos por archivo, con sugerencias de las etiquetas existentes |

**Etiquetas** ofrecen sugerencias del conjunto compartido de categorías: todos los nombres de etiquetas almacenados excepto las entradas `module_shop`, así que las palabras clave de artículos, etiquetas de archivos, etiquetas de noticias y etiquetas de calendario pueden aparecer como sugerencias. Cada elemento sigue almacenando su propia lista: las etiquetas de archivos se guardan como categorías de tipo `file`, las palabras clave de artículos como tipo `article`. La **Buscar** del centro de archivos coincide con nombres de archivo, **Adicional**, **Descripción** y **Palabras clave**. Las **Etiquetas** libres no se buscan.

**Palabras clave** son metadatos estructurados: una categoría marcada **Obligatorio** rechaza el guardado hasta que se elige una clave. Se definen en **Administración → Categorías de archivos**. Consulta [Categorías de archivos](../../administrator/file-categories/01-file-categories.md).

El interruptor **Descarga asegurada de frontend solamente** oculta los archivos a los visitantes anónimos; consulta [Proteger contenido con inicio de sesión del frontend](../protect-content/01-protect-content.md).

Cuando el sitio permite más de un idioma, los campos de metadatos muestran una pestaña por idioma. La pestaña **Estándar** contiene el idioma predeterminado y las otras pestañas contienen traducciones del título, la descripción, los derechos de autor y el texto alternativo.

## Restricciones de subida {/* #upload-restrictions */}

:::note
Los archivos llamados `.htaccess`, `web.config`, `lighttpd.conf` o `nginx.conf`, y los nombres que empiezan por un punto, se rechazan por motivos de seguridad.
:::

:::note
Los archivos sin extensión y los archivos con una extensión fuera de la lista de subida permitida se rechazan con un mensaje que nombra las extensiones permitidas.
:::

:::note
El tamaño de subida está limitado por el límite de subida del servidor y por el tamaño máximo de archivo configurado. Un archivo más grande se rechaza con un mensaje que nombra el tamaño máximo permitido.
:::

:::warning
Si existe un archivo con el mismo nombre en la carpeta de destino y **Reemplazar archivos homónimos** está desactivado, la subida se rechaza con un mensaje que nombra el archivo existente.
:::

## Pasos siguientes {/* #next-steps */}

- Organiza archivos y carpetas: [Centro de archivos](01-file-center.md).
- Sube muchos archivos a la vez: [Subida de varios archivos](03-multiple-upload.md).
- Usa imágenes en un artículo: [Imágenes](../content-parts/09-images.md).
- Define categorías de palabras clave: [Categorías de archivos](../../administrator/file-categories/01-file-categories.md).
- Oculta archivos a visitantes anónimos: [Proteger contenido con inicio de sesión del frontend](../protect-content/01-protect-content.md).
