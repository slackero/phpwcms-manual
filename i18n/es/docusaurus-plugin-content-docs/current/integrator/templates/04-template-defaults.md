---
title: Valores predeterminados de plantillas
description: Entiende conf.template_default.inc.php, el array template_default, su orden de carga y sobrescritura, y el array settings con marcado de formularios y grupos de campos personalizados.
sidebar_position: 4
---

# Valores predeterminados de plantillas

`$template_default` es el array que controla el marcado que phpwcms envuelve alrededor del contenido: titulares, espaciadores, tablas de imágenes, tablas de navegación, breadcrumbs, formatos de fecha y los ajustes que alternan el comportamiento de formularios o partes de contenido. Reside en `include/config/conf.template_default.inc.php` y se inicializa desde el archivo incluido `include/config/dist.conf.template_default.inc.php`.

## Los dos archivos {/* #the-two-files */}

| Archivo | Función |
| --- | --- |
| `include/config/dist.conf.template_default.inc.php` | Plantilla incluida. Documenta cada clave y su valor predeterminado. Nunca la edites; las actualizaciones la reemplazan |
| `include/config/conf.template_default.inc.php` | Copia de la instalación creada por el asistente de configuración a partir de la plantilla incluida. Sobrevive a las actualizaciones. Edítala para un cambio de todo el sitio |

El archivo incluido comienza con los valores predeterminados de la tabla de navegación simple y continúa con el marcado de artículos, imágenes, fechas, noticias, relacionados y RSS, terminando con `$template_default['settings']` y `$template_default['tracking']`.

:::tip
Cambia un valor en `conf.template_default.inc.php` solo cuando el cambio deba aplicarse a cada página del sitio. El conjunto de plantillas activo se carga después de este archivo y sobrescribe `classes`, `attributes`, `search_highlight` y `settings.form_field_markup` en su propio `template_default.php`. Cuando el conjunto define la clave que quieres cambiar, usa en su lugar una plantilla de layout o un archivo de sobrescritura de nivel.
:::

## Orden de carga {/* #load-order */}

phpwcms construye `$template_default` en este orden; los archivos posteriores sobrescriben valores anteriores:

1. Tu `conf.template_default.inc.php` (inicializado desde `dist.conf.template_default.inc.php`). Cuando falta ese archivo, phpwcms recurre al archivo incluido `dist.conf.template_default.inc.php`.
2. Clases y atributos del núcleo de `$phpwcms['default_template_classes']` y `$phpwcms['default_template_attributes']`, combinados con cualquier `$template_default['classes']` y `$template_default['attributes']` que definas. `data-gallery` usa `gallery` de forma predeterminada.
3. El conjunto de plantillas activo: `template/sets/<slug>/template_default.php`, después `template/sets/<slug>/custom/template_default.php` cuando existe.
4. El archivo **Configuración** seleccionado en la plantilla de layout: `template/inc_settings/template_default/<file>`, recurriendo al archivo de ajustes del conjunto.
5. El archivo **Configuración** seleccionado en el nivel de estructura, resuelto de la misma forma.

Fuentes: `include/inc_front/content.func.inc.php:498-530`, `include/inc_lib/template_sets.inc.php:532-550`.

Las listas desplegables **Configuración** de la plantilla de layout y del nivel de estructura enumeran solo archivos `.php` de `template/inc_settings/template_default/`; un archivo de sobrescritura debe usar la extensión `.php` para aparecer allí. El valor almacenado es el nombre simple del archivo; phpwcms quita las barras del valor antes de resolverlo. Un archivo que no se encuentra se omite silenciosamente.

:::warning
Un archivo de sobrescritura es PHP simple incluido en tiempo de renderizado. Puede cambiar cualquier clave `$template_default`, incluidas claves de las que depende otra plantilla. Mantén los archivos de sobrescritura centrados en las claves que necesita el layout o el nivel.
:::

## Claves de nivel superior {/* #top-level-keys */}

| Clave | Controla |
| --- | --- |
| `nav_row` | Navegación de texto simple: marcado antes, después y entre, envoltorios de enlace activo y hover |
| `nav_table_simple_struct` | Navegación de tabla simple: ancho, borde, relleno y espaciado de celda |
| `nav_table_struct` | Navegación de tabla completa: tabla, celda, fila, hover y marcado activo, imágenes espaciadoras, anulaciones `array_struct` por nivel |
| `top_*` | Listado de artículos destacados: envoltorio de entrada, titular, subtitular, texto y marcado de leer más, espacios, `top_count` |
| `list_*` | Entradas de lista en niveles de estructura: imagen inicial, marcado de titular |
| `article` | Renderizado de artículo: envoltorios de título, subtítulo y resumen, espaciadores, cabecera y subtítulo de contenido, clases de texto y código, signos de enlace y viñeta, enlace superior, celdas de archivo y formulario, marcado de tabla de imagen y lista de imágenes y tamaños predeterminados |
| `article_order` | Orden predeterminado de artículos en un nivel: `0` manual, `2` fecha de creación, `4` fecha de inicio, más `1` para descendente |
| `article_paginate_navi`, `article_paginate_show` | Marcado de la paginación de artículos y dónde aparece (`top`, `bottom`, `rt`) |
| `article_render_anchor` | `true` renderiza el ancla `jumpID` del artículo |
| `breadcrumb_*` | Espaciador, envoltorios activos y sin enlace para breadcrumbs |
| `date`, `time` | Idioma y cadenas de formato predeterminados: `date` para fechas larga, media, corta y de artículo, `time` para horas larga y corta |
| `imagegallery_default_*` | Número de columnas, ancho, alto y espaciado para galerías de imágenes |
| `news` | Envoltorios de lista de noticias, marcado de enlace, ajustes de recorte de título, formato e idioma de fecha, campo de ordenación (`cdate`, `udate`, `ldate`, `kdate`) |
| `related`, `rss` | Marcado de artículos relacionados y el icono RSS |
| `space_top`, `space_bottom`, `space_aftertop_text`, `space_between_list`, `space_between_sum` | Marcadores de posición de espaciado entre secciones de página |
| `body` | Valores `id` y `class` para la etiqueta `<body>`; útil en archivos de sobrescritura |
| `search_highlight` | Marcado de prefijo y sufijo alrededor de coincidencias de búsqueda; predeterminado `<mark class="highlight">` y `</mark>` |
| `classes`, `attributes` | Nombres de clase y atributos combinados con los valores predeterminados del núcleo |
| `settings` | Interruptores de comportamiento y grupos de campos personalizados, consulta abajo |

El archivo incluido `dist.conf.template_default.inc.php` comenta cada clave en línea. Lee ese archivo para el valor predeterminado exacto de una clave.

## El array settings {/* #the-settings-array */}

`$template_default['settings']` contiene interruptores y definiciones repetibles que no encajan en las claves de marcado. Cada clave es opcional; el archivo incluido trae los valores predeterminados mostrados aquí.

### `force_article_list_mode` {/* #force_article_list_mode */}

Valor predeterminado `0`. Cuando un nivel de estructura contiene exactamente un artículo, phpwcms cambia al modo de detalle de artículo y muestra el artículo directamente. Define el valor en `1` para mantener la vista de lista en ese caso (`content.func.inc.php:710`).

### `form_field_markup` {/* #form_field_markup */}

Array vacío predeterminado. Define el marcado predeterminado para campos de formulario en todas las partes de contenido de formulario. Las claves son tipos de elemento de formulario más claves de envoltorio de campo (`cnt23.func.inc.php:38-72`, `cnt23.article.inc.php:86-90`):

| Clave | Marcado |
| --- | --- |
| `checkbox_bs`, `radio_bs` | Envoltorio y atributos para casillas y botones de opción que usan marcado de Bootstrap (valores de layout de formulario B3/B4/B5) |
| `checkbox`, `radio` | Lo mismo para todo otro marcado |
| `input`, `textarea`, `select`, `list`, `upload`, `submit`, `reset` | `class` y `attributes` predeterminados |
| `field_label`, `field_wrapper`, `field_error`, `field_success`, `field_group` | `class` predeterminada para la etiqueta de campo, el envoltorio de campo, los envoltorios de mensaje de error y éxito y el envoltorio de grupo de campos; los valores predeterminados del núcleo son `form-label`, `form-field`, `form-error`, `form-success` y vacío |
| `form` | `class` predeterminada para el elemento form |

Subclaves de casilla y botón de opción: `wrapper`, `wrapper_inline`, `wrapper_inline_replace` (booleano; `true` permite que el envoltorio en línea reemplace al envoltorio normal en lugar de añadirse), `input`, `input_attributes`, `label`, `label_inline`, `label_attributes` y `label_position` (`wrap` pone el input dentro de la etiqueta, `after` coloca la etiqueta después del input). Los valores `*_attributes` se insertan literalmente, así que deben provenir solo de configuración de plantilla. Una clase definida en el campo individual del formulario siempre prevalece sobre el valor predeterminado aquí.

```php
$template_default['settings']['form_field_markup'] = array(
    'checkbox_bs' => array(
        'wrapper' => 'form-check form-switch',
        'input_attributes' => 'role="switch"'
    ),
    'submit' => array('class' => 'btn btn-primary')
);
```

### `html5_player` {/* #html5_player */}

Por defecto enumera los tamaños predefinidos para la parte de contenido **Flashplayer** (reproductor HTML5): `426x240`, `640x360`, `854x480`, `1280x720`, `1920x1080`, `2560x1440`, `3840x2160` más cuatro preajustes 21:9 (`640x267`, `854x356`, `1280x533`, `1920x800`). Cada entrada asigna una clave `widthxheight` a la etiqueta mostrada en el editor. Añade o elimina entradas bajo `html5_player` → `sizes` para cambiar la lista en el selector de tamaño de la parte de contenido. Cuando `sizes` está vacío, phpwcms recurre a una lista integrada que aún contiene tamaños desactualizados.

### Grupos de campos personalizados {/* #custom-field-groups */}

Cinco claves registran campos de formulario adicionales para tipos de parte de contenido. Comparten la sintaxis de definición de campos de Custom Content Parts:

| Clave | Parte de contenido | Prefijo de etiqueta |
| --- | --- | --- |
| `tabs_custom_fields` | Tabs | `TAB_` |
| `imagespecial_custom_fields` | Images special | `IMGSPCL_` |
| `wysiwyg_custom_fields` | WYSIWYG HTML | `WYSIWYG_` |
| `customctp_custom_fields` | Custom CP, grupos de campos heredados basados en archivos | `CUSTCTP_` |
| `imgdiv_custom_fields` | Images `<div>` | `IMGDIV_` |

Cada clave contiene un mapa de nombres de grupo a definiciones de grupo:

```php
$template_default['settings']['tabs_custom_fields']['fieldgroup1'] = array(
    'legend' => 'Field group name',
    'template' => 'default', // bind to a template name, or 'default'
    'fields' => array(
        'string1' => array(
            'legend' => 'Field 1',
            'type' => 'str',
            'render' => 'html',
            'maxlength' => 100,
            'placeholder' => '',
            'hr' => 0
        )
    )
);
```

Reglas de grupo y campo:

- `legend` es la etiqueta del grupo mostrada en el formulario de la parte de contenido; `template` vincula el grupo a un nombre de plantilla de parte de contenido, y `default` es el grupo activo mientras la parte de contenido usa la plantilla predeterminada (ninguna plantilla seleccionada).
- `fields` usa la sintaxis de definición de campos de Custom Content Parts, pero los renderizadores heredados admiten menos tipos. Tabs, por ejemplo, acepta `str`, `textarea`, `option`, `select`, `int`, `float`, `bool` y `file`; cualquier otro tipo vuelve a `str` (`cnt32.inc.php:122`). Las opciones admitidas incluyen `render` (`html`, `markdown`, `plain`, `wysiwyg`), `maxlength`, `rows`, `min`, `max`, `placeholder`, `default` (preselecciona valores de opción, botón de opción y casilla), `class` y `hr` (separador). Comprueba la plantilla de formulario de la parte de contenido antes de usar un tipo fuera de esa lista.
- Para `select` y `option`, define `values` como un array `key => label`. La clave seleccionada se renderiza en `{TAB_OPTIONNAME}` y cada opción tiene un bloque coincidente `[TAB_OPTIONNAME_OPTION1]…[/TAB_OPTIONNAME_OPTION1]`.
- Las etiquetas de campo usan el prefijo de la parte de contenido, por ejemplo `[TAB_STRING1]{TAB_STRING1}[/TAB_STRING1]` para un campo llamado `string1` en un grupo de pestañas. Los ejemplos comentados en `dist.conf.template_default.inc.php` muestran las etiquetas para cada parte de contenido.

:::note
Las partes de contenido personalizadas creadas en **Diseño → Custom Content Parts** ya no necesitan `customctp_custom_fields`. La clave permanece para instalaciones que aún usan grupos de campos basados en archivos; `customctp_custom_fields` es la alternativa cuando una parte Custom CP no tiene una fila de definición coincidente.
:::

### `tracking` {/* #tracking */}

Contiene patrones para códigos de seguimiento de Google Analytics, Google Tag Manager y Matomo. El archivo incluido deja cada patrón comentado y advierte contra sobrescribirlos. Configura el seguimiento mediante la pestaña **Tracking & Cookie Consent** de la plantilla de layout. Consulta [Editor de plantillas](../template-editor/01-template-editor.md).

## Ejemplos prácticos {/* #practical-examples */}

Cambia la clase del body solo para una plantilla de layout: crea `template/inc_settings/template_default/theme-dark.php`:

```php
<?php
if (!defined('PHPWCMS_ROOT')) {
    die('You Cannot Access This Script Directly, Have a Nice Day.');
}

$template_default['body']['class'] = 'theme-dark';
```

Después introduce `theme-dark.php` en el campo **Configuración** de la plantilla de layout. Solo las páginas que usan esa plantilla obtienen la clase.

Cambia el tamaño de imagen predeterminado para cada página, en `include/config/conf.template_default.inc.php` (los conjuntos de plantillas no sobrescriben los valores predeterminados de imagen de `article`):

```php
$template_default['article']['image_default_width']  = '640';
$template_default['article']['image_default_height'] = '480';
```

:::tip
Guarda una copia de `conf.template_default.inc.php` con tus copias de seguridad de plantillas. Después de una actualización permanece intacto, pero una restauración del sitio necesita el archivo de vuelta.
:::

## Véase también {/* #see-also */}

- [Sistema de plantillas](01-template-system.md)
- [Layout de página](02-layout-templates.md)
- [Conjuntos de plantillas](03-template-sets.md)
- [Editor de plantillas](../template-editor/01-template-editor.md)
- [Configuración y entorno](../../getting-started/07-configuration.md)
- [Crea y diseña partes de contenido personalizadas](../../administrator/custom-content-parts/01-build-and-design.md)
