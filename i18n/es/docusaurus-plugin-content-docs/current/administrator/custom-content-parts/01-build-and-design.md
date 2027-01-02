---
title: Crea y diseña partes de contenido personalizadas
description: Crea definiciones de partes de contenido personalizadas con campos, modos, preajustes y plantillas iniciales, y diseña su marcado de salida en template/inc_cntpart/custom/.
sidebar_position: 1
---

# Crea y diseña partes de contenido personalizadas

Una parte de contenido personalizada es una estructura de datos reutilizable que los editores rellenan mediante la parte de contenido **Custom CP**. Como administrador creas la definición en **Diseño → Custom Content Parts**: le das un nombre, eliges si muestra un registro o una lista y defines los campos. Como integrador diseñas la salida en un archivo de plantilla o empiezas desde el código de plantilla generado.

![La lista de Custom Content Parts en el menú Design](/img/manual/es/custom-content-parts/01-list.webp)

## Antes de empezar {/* #before-you-start */}

- Has iniciado sesión con una cuenta que tiene el permiso **Custom Content Parts**. Consulta [Usuarios y grupos de usuarios](../users-usergroups/01-users-and-usergroups.md).
- Sabes qué datos necesitan introducir los editores. Las definiciones se comparten: cambiar una cambia cada parte de contenido que la usa.

## Abrir el constructor {/* #open-the-builder */}

1. En el backend, abre **Diseño** → **Custom Content Parts**.
2. La lista muestra cada definición configurada con las columnas **Estado**, **Título**, **Identifier Key**, **Modo**, **Fields** y **Acciones**.
3. Haz clic en **Nuevo Custom Content Part** para añadir una definición, o en el botón de lápiz de una fila para editar una.

La lista también muestra definiciones que vienen de otros lugares y no se pueden editar en el backend:

| Insignia | Significado |
| --- | --- |
| **Preajuste** | Un archivo JSON de preajuste incluido o colocado en la carpeta de preajustes; se enumera para su uso, solo lectura |
| **Legacy** | Una definición registrada mediante un array de configuración heredado; se enumera para su uso, solo lectura |

Las entradas de solo lectura muestran **Solo lectura (Archivo)** en lugar de botones de acción.

## Ajustes de la definición {/* #definition-settings */}

![Edición de la definición Team Members con la tabla de campos y el interruptor de plantilla inicial](/img/manual/es/custom-content-parts/02-edit.webp)

| Campo | Finalidad |
| --- | --- |
| Title / Display Name | Nombre que se muestra a los editores en la lista de tipos de contenido como `Custom CP: <title>`. Admite tokens de idioma `@@…@@` |
| Identifier Key / Alias | Clave en minúsculas para URL, plantillas y JSON. Caracteres permitidos: `a-z`, `0-9`, `-` y `_`. Debe ser única |
| Mode | **Repetidor (Lista)** muestra uno o más registros ordenables (el valor predeterminado); **Elemento único** muestra exactamente un registro |
| Description | Línea de instrucción breve que se muestra bajo el título en la lista de administración **Custom Content Parts** |
| Icon | Clase de FontAwesome que se muestra junto al título en la lista de administración, por ejemplo `fa-cube` o `fa-star` |
| Active | Las definiciones inactivas permanecen en la lista pero no se ofrecen a los editores |

:::note
Al guardar, la clave se convierte a minúsculas y se le quitan otros caracteres. Cuando al menos una parte de contenido usa la clave, el campo se bloquea y muestra una insignia de bloqueo con el recuento de uso. Crea una definición nueva en lugar de renombrar una clave que el contenido ya usa.
:::

:::note
Un título sin clave deriva la clave del título. Dos definiciones no pueden compartir una clave.
:::

## Definiciones de campos {/* #field-definitions */}

La tarjeta **Definiciones de campos** contiene la tabla de campos. Haz clic en **Añadir campo** para añadir una fila, arrastra el asa para reordenar las filas y haz clic en el botón de papelera para eliminar una. El orden de las filas es el orden que ven los editores.

| Columna | Finalidad |
| --- | --- |
| Key (Tag) | Clave de campo en minúsculas. La tabla muestra una vista previa de la etiqueta de plantilla como `{FIELD_KEY}` |
| Label / Title | Etiqueta del campo en el formulario del editor. La segunda línea contiene el texto de marcador de posición opcional |
| Type | Tipo de campo, consulta la tabla de abajo |
| Divider | Renderiza un separador `<hr>` antes de este campo en el formulario del editor |
| Options / Config | Valores para **Dropdown** y **Radio**, y el valor predeterminado opcional para cada tipo |
| Action | Elimina la fila tras una confirmación |

### Tipos de campo {/* #field-types */}

| Tipo | Valor de la etiqueta de plantilla |
| --- | --- |
| Text (Single line) | Texto plano |
| Textarea | Texto multilínea, opcionalmente renderizado como HTML o Markdown |
| WYSIWYG Editor | HTML de texto enriquecido del editor configurado |
| Dropdown (Select) | Clave de opción almacenada; condicionales por opción, consulta abajo |
| Radio (Option) | Clave de opción almacenada; condicionales por opción, consulta abajo |
| Checkbox / Toggle | Un espacio cuando está activado, vacío cuando está desactivado; usa el condicional `[FIELD]` para texto fijo |
| Integer Number | Número entero |
| Decimal / Float | Número con decimales |
| Color Picker | Valor de color |
| Date | Valor de fecha |
| File Download | URL de archivo resuelta a partir de la selección del centro de archivos |
| Image Picker | URL de imagen resuelta a partir de la selección del centro de archivos |
| URL / Link | Dirección web o enlace |

El formulario expone solo los valores de opción y el valor predeterminado. Las definiciones JSON importadas también pueden incluir `class`, `attributes`, `wrapper_class` y `label_class` para un campo; `attributes` se insertan literalmente y deben provenir solo de configuración de confianza.

Para **Dropdown** y **Radio**, rellena **Opciones / Configuración** con una opción por línea como `key:Label`. También se acepta el separador `=`, y una línea sin separador usa el mismo texto como clave y etiqueta. Un valor de texto con dos puntos se divide solo en los primeros dos puntos.

`{FIELD_KEY}` renderiza la **clave** de la opción almacenada, no su etiqueta. Para cada opción, el renderizador también rellena una etiqueta condicional llamada `[FIELD_KEY_OPTKEY]…[/FIELD_KEY_OPTKEY]`, donde `OPTKEY` es la clave de opción en mayúsculas. Usa estos bloques para imprimir etiquetas o marcado por cada elección:

```
[STYLE_STYLE1]<strong>Style 1</strong>[/STYLE_STYLE1]
[STYLE_STYLE2]<em>Style 2</em>[/STYLE_STYLE2]
```

El texto interior del bloque se inserta solo para la opción coincidente. `{STYLE_STYLE1}` también funciona como marcador de posición simple: renderiza la clave de opción cuando coincide y queda vacío en caso contrario.

### Claves reservadas {/* #reserved-keys */}

Las claves de campo no deben ser nombres de etiqueta estándar de partes de contenido de phpwcms. Estas claves se rechazan:

`title`, `subtitle`, `attr_class`, `attr_id`, `anchor`, `id`, `before`, `after`, `html`, `text`, `cpt_key`, `module`, `cpt_title`, `cpt_desc`, `item_index`, `item_num`, `item_total`

Elige en su lugar una clave específica del dominio como `headline`, `subline` o `cta_label`. El guardado se rechaza con un mensaje que nombra la clave infractora.

:::warning
Cambiar una clave de campo rompe los datos existentes: los registros almacenados conservan la clave antigua y la clave nueva queda vacía. Prefiere añadir un campo nuevo en lugar de renombrar uno que los editores ya rellenaron.
:::

## Plantilla inicial y archivos de plantilla {/* #starter-template-and-template-files */}

phpwcms renderiza una parte de contenido personalizada mediante un archivo de plantilla. Se requiere un archivo de plantilla: sin él, la parte de contenido no renderiza ninguna salida. phpwcms busca los siguientes archivos en orden y usa la primera coincidencia:

1. `template/inc_cntpart/custom/<key>/default.tmpl`
2. `template/inc_cntpart/custom/<key>/default.html`
3. `template/inc_cntpart/custom/<key>.tmpl`
4. `template/inc_cntpart/custom/<key>.html`
5. `default.tmpl` / `default.html` del conjunto de plantillas activo como última alternativa

La forma de carpeta prevalece cuando existen tanto `default.tmpl` como un archivo plano. El interruptor de plantilla inicial siempre escribe la forma de carpeta.

### Crear una plantilla inicial {/* #create-a-starter-template */}

1. Guarda la definición para que exista la clave.
2. En el formulario de edición, mantén activado el interruptor **Crear automáticamente archivo de plantilla:** para escribir el código de plantilla al guardar. Cuando el archivo ya existe, el interruptor se etiqueta como **Sobrescribir archivo de plantilla:** y está desactivado de forma predeterminada.
3. Alternativamente, copia el área de texto **Plantilla de inicio (Scaffold)** con **Copiar al portapapeles** y guárdala manualmente en la ruta mostrada arriba.

El formulario muestra una insignia verde con la ruta una vez que existe el archivo de plantilla.

### Sintaxis de plantilla {/* #template-syntax */}

El código de plantilla generado muestra las etiquetas que admite el renderizador. Cada etiqueta de sección tiene una contrapartida `_ELSE` (`[FIELD_KEY_ELSE]…[/FIELD_KEY_ELSE]`, `[TITLE_ELSE]…[/TITLE_ELSE]`, `[ATTR_CLASS_ELSE]…[/ATTR_CLASS_ELSE]`) que se renderiza cuando la etiqueta está vacía:

| Etiqueta | Valor |
| --- | --- |
| `{FIELD_KEY}` | Valor del campo `field_key`, clave en mayúsculas |
| `[FIELD_KEY]…[/FIELD_KEY]` | Sección renderizada solo cuando el campo tiene un valor |
| `{CUSTCTP_FIELD_KEY}`, `[CUSTCTP_FIELD_KEY]…[/CUSTCTP_FIELD_KEY]` | Formas con prefijo de las mismas etiquetas; úsalas cuando una clave de campo chocaría con una etiqueta estándar de parte de contenido |
| `[TITLE]…[/TITLE]` | Sección alrededor del título de la parte de contenido |
| `{TITLE}`, `{SUBTITLE}` | Título y subtítulo de la parte de contenido |
| `[ATTR_CLASS]…[/ATTR_CLASS]` | Sección alrededor del valor del atributo `class`, para que una clase de atributo vacía no deje marcado suelto |
| `{ATTR_CLASS}`, `{ATTR_ID}` | Clase de atributo e ID de los ajustes de la parte de contenido |
| `{TEXT}`, `{HTML}` | Contenido de los campos de texto plano y HTML del formulario de la parte de contenido |
| `{BEFORE}`, `{AFTER}` | Valores de espaciado de la parte de contenido |
| `{ANCHOR}`, `{ID}` | Interruptor de anclaje e ID de la parte de contenido |
| `{CPT_KEY}`, `{CPT_TITLE}`, `{CPT_DESC}` | Clave de definición, título y descripción de la parte de contenido |

En modo **Repetidor (Lista)**, la plantilla también usa secciones de registro:

| Sección | Envuelve |
| --- | --- |
| `<!--CUSTOM_HEADER_START//-->…<!--CUSTOM_HEADER_END//-->` | Marcado anterior al primer registro |
| `<!--CUSTOM_ENTRY_START//-->…<!--CUSTOM_ENTRY_END//-->` | Un registro; se repite para cada entrada |
| `<!--CUSTOM_FOOTER_START//-->…<!--CUSTOM_FOOTER_END//-->` | Marcado posterior al último registro |
| `<!--CUSTOM_ENTRY_SPACER_START//-->…<!--CUSTOM_ENTRY_SPACER_END//-->` | Marcado opcional insertado entre dos registros; un salto de línea cuando falta |

Dentro de la plantilla de entrada están disponibles estas etiquetas de bucle:

| Etiqueta | Valor |
| --- | --- |
| `{ITEM_INDEX}` | Índice basado en cero del registro actual |
| `{ITEM_NUM}` | Número basado en uno del registro actual |
| `{ITEM_TOTAL}` | Número total de registros |
| `[ITEM_FIRST]…[/ITEM_FIRST]`, `[ITEM_FIRST_ELSE]…[/ITEM_FIRST_ELSE]` | Se renderiza solo para el primer registro, o para todos los demás |
| `[ITEM_LAST]…[/ITEM_LAST]`, `[ITEM_LAST_ELSE]…[/ITEM_LAST_ELSE]` | Se renderiza solo para el último registro, o para todos los demás |
| `[ENTRY_DATA]…[/ENTRY_DATA]` | Se conserva por registro y se recopila; `[DATA]…[/DATA]` en la cabecera o el pie recibe todos los datos de entrada recopilados |

El modo Single Item renderiza la plantilla una vez sin las tres secciones de registro.

:::tip
El código de plantilla elige el marcado según el tipo de campo: las casillas renderizan una insignia, las imágenes una etiqueta `<img>` y las URL un enlace. Reemplaza el marcado y las clases de ejemplo por el marcado que necesita tu sitio, y mantén a su alrededor las etiquetas de sección.
:::

:::note
Las plantillas personalizadas en `template/inc_cntpart/custom/` son archivos de la instalación. Permanecen en su lugar a través de las actualizaciones. Guarda una copia con tus copias de seguridad de plantillas.
:::

## Importar y exportar {/* #import-and-export */}

- **Exportar JSON** en una fila de la lista descarga la definición como `custom_cpt_<key>.json`.
- **Importar JSON** en la página de lista acepta un archivo subido o JSON pegado. La importación crea una definición nueva e ignora el ID almacenado; una definición con la misma clave no se sobrescribe.
- El JSON no válido se rechaza con un mensaje y no se guarda nada.

Usa la exportación y la importación para mover una definición entre instalaciones. Envía con ella el archivo de plantilla y comprueba las claves de campo y las opciones en la copia importada.

## Eliminar una definición {/* #delete-a-definition */}

Usa el botón de papelera en la fila de la lista y confirma. Eliminar quita la fila de la definición de **Custom Content Parts** y de la lista de tipos de contenido. Las partes de contenido que ya usan la clave conservan sus registros almacenados, y las páginas existentes siguen renderizándose mediante el archivo de plantilla en `template/inc_cntpart/custom/<key>/`. Los editores ya no pueden añadir nuevas partes de contenido de ese tipo. Crea de nuevo una definición con la misma clave para editar los valores almacenados en el formulario.

:::warning
Eliminar una definición no es reversible en el backend. Expórtala primero cuando las partes de contenido la usen.
:::

## Vista del editor {/* #editor-view */}

Los editores añaden la parte de contenido Custom CP y eligen la definición por su título e icono. El formulario y su manejo de registros se describen en [Custom CP](../../editor/content-parts/36-custom-cp.md).

## Véase también {/* #see-also */}

- [Parte de contenido Custom CP](../../editor/content-parts/36-custom-cp.md)
- [Sistema de plantillas](../../integrator/templates/01-template-system.md)
- [Panel de administración](../admin-panel/01-admin-panel.md)
