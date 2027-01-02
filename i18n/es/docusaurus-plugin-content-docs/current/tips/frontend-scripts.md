---
title: Recetas de scripts de frontend
description: "Usa los scripts de frontend incluidos con phpwcms 2.x: activa los ejemplos listos, escribe etiquetas de reemplazo personalizadas y disparadores de partes de contenido."
sidebar_position: 4
---

# Recetas de scripts de frontend

phpwcms 2.x incluye un conjunto de scripts de frontend listos en las carpetas `disabled/` de los directorios de hooks. Muchas funciones que necesitaban complementos de la comunidad en phpwcms 1.x ahora están a mover un archivo de distancia. Esta página enumera los scripts incluidos, muestra cómo activarlos y cómo escribir los tuyos.

## Qué harás {/* #what-you-will-do */}

- Activar un script incluido moviéndolo fuera de `disabled/`.
- Elegir el ejemplo adecuado para una tarea.
- Escribir tu propio script de renderizado con una etiqueta de reemplazo personalizada o un disparador de parte de contenido.

## Cómo se cargan los scripts de frontend {/* #how-frontend-scripts-load */}

La mecánica se describe en [Scripts de frontend](../integrator/frontend-scripts/01-frontend-scripts.md). La versión corta:

- `template/inc_script/frontend_init/` se ejecuta antes de que se renderice el artículo. Úsalo para redirecciones, idioma y contexto.
- `template/inc_script/frontend_render/` se ejecuta sobre el marcado de página terminado en `$content['all']`. Úsalo para reemplazos y marcado añadido.
- Solo se cargan archivos `.php` directamente en el directorio, en orden alfabético. Se ignoran los subdirectorios como `disabled/`.
- Los interruptores `allow_ext_init` y `allow_ext_render` en `include/config/conf.inc.php` están activados de forma predeterminada.

Para activar un ejemplo, mueve el archivo un nivel hacia arriba:

```text
template/inc_script/frontend_render/disabled/h3_menu.php
                                    ↓
template/inc_script/frontend_render/h3_menu.php
```

:::warning
Cada script se ejecuta en cada solicitud del frontend. Dos scripts que reemplazan la misma etiqueta o reescriben `$content['all']` pueden pelearse. Activa solo lo que necesites y comprueba la página después de cada script nuevo.
:::

## Scripts init incluidos {/* #shipped-init-scripts */}

Todos los ejemplos residen en `template/inc_script/frontend_init/disabled/`.

| Script | Qué hace |
| --- | --- |
| `lang_redirect.php` | Asigna dominios a árboles de idioma y redirige con 301; detección opcional del idioma del navegador. Edita el array `$_DOMAIN_REDIRECT` al inicio. |
| `domaincheck.php` | Redirige las solicitudes cuyo host no coincide con el dominio del nivel al dominio correcto. |
| `lang.init.php` | Define el mapa de nivel a idioma `$phpwcms['id_lang']` y establece el idioma del frontend a partir del árbol actual. |
| `inject_body_id.php` | Define el ID de estructura de primer nivel como `<body id>`, práctico para CSS por sección. |
| `trigger_test.php` | Ejemplo de disparador de parte de contenido que reemplaza `{CPDATE}` por la fecha de creación de la parte de contenido. |
| `felogin.init.php` | Parte init del conjunto opcional de scripts de inicio de sesión del frontend; consulta `template/inc_script/felogin/README.txt`. |

## Scripts de renderizado incluidos {/* #shipped-render-scripts */}

Todos los ejemplos residen en `template/inc_script/frontend_render/disabled/`.

| Script | Qué hace |
| --- | --- |
| `h3_menu.php` | Reemplaza `{H3_MENU}` por un menú de pie o lateral: cada nivel superior como `<h3>` más su submenú. |
| `customPageTitle.php` | Compone el título de página a partir del nombre del nivel, el título del layout y el título del artículo. Edita el orden y los separadores del array al inicio. |
| `keywords.php` | Ejemplo de `set_meta()`: amplía las palabras clave y define etiquetas description, robots y http-equiv. |
| `email_subject.php` | Reemplaza el valor del campo oculto del formulario `[%GLOBAL_FORM_SUBJECT%]` por `web form: <page title>`. |
| `makeEmailSpamSave.php` | Ofusca direcciones de correo y enlaces `mailto:` en la página terminada. |
| `logged_in.php` | Ejemplo de contenido condicional `[LOGGED_IN]…[/LOGGED_IN]` mediante `render_cnt_template()`. |
| `switchCSS.php` | Selector de hoja de estilos basado en cookie: `?switchCSS=<name>` elige `template/inc_css/alternate/<name>.css`. |
| `switchFontSize.php` | Selector de tamaño de fuente basado en cookie para plantillas que proporcionan los enlaces correspondientes. |
| `breadcrumb.php` | Breadcrumb alternativo `{BREADCRUMB_ARTICLE}` que incluye el título del artículo. |
| `list_form_entries.php` | Renderiza entradas de formulario almacenadas en `{FORM_RESULT_LISTING}` usando tu propio marcado de cabecera, entrada y pie. Define `FORM_ID` y `FIELDS`. |
| `fe_user.php` | Ayudante de registro y gestión para usuarios del frontend (usa `feuser_regkey`). |
| `grouped-accordion.php` | Acordeón de JavaScript nativo para grupos de partes de contenido. |
| `gallery.php` | Clase de galería de imágenes basada en carpetas `phpwcmsImageGallery`. |
| `calendar.php` | Reemplaza `{CALENDAR}` por un calendario dinámico creado a partir de `template/calendar/calendar.ini`. |
| `vgwort.php` | Píxel de recuento para VG Wort: lee `VGW:<code>` de las palabras clave del artículo y reemplaza `{VGWort}`. |
| `memory_usage.php` | Añade el uso de memoria de PHP a la página; solo para depuración. |
| `menuStructure.php` | Vuelca `$LEVEL_ID` y las estructuras con `dumpVar()`; solo para depuración. |
| `felogin.render.php` | Parte de renderizado del conjunto opcional de scripts de inicio de sesión del frontend. |
| `lang.render.php`, `lang_replace.php` | Etiquetas de cambio de idioma `{SWITCH_LANG}`, `{LANG}` y filtrado de bloques `[en]…[/en]`. Consulta los comentarios de los archivos e [Idiomas](../editor/languages/01-languages.md). |

:::note
`email_subject.php` funciona con la parte de contenido Form actual: añade un campo oculto cuyo valor sea `[%GLOBAL_FORM_SUBJECT%]` y después usa ese campo como asunto del correo o como parte de él.
:::

## Escribir tu propio script de renderizado {/* #write-your-own-render-script */}

Empieza con el mismo patrón que usa cada script incluido:

```php
<?php
if (!defined('PHPWCMS_ROOT')) {
    die('You Cannot Access This Script Directly, Have a Nice Day.');
}

// Replace a placeholder in the finished page
if (str_contains($content['all'], '{YEAR}')) {
    $content['all'] = str_replace('{YEAR}', date('Y'), $content['all']);
}
```

Reglas generales:

- Nunca imprimas ni hagas echo directamente. La salida antes de que se renderice la plantilla rompe redirecciones y cookies (`headers already sent`).
- Escapa los valores dinámicos con `html_specialchars()` cuando construyas marcado.
- Protege el trabajo costoso con `str_contains()` para que las páginas sin el marcador de posición no paguen nada.
- Mantén las consultas a la base de datos poco frecuentes; `_dbQuery()` está disponible cuando necesites datos.
- Elimina el archivo o renómbralo a `*.php.off` para desactivar un script.

## Añadir un disparador de parte de contenido {/* #add-a-content-part-trigger */}

Un disparador de parte de contenido recibe cada parte de contenido renderizada y su registro de base de datos. Úsalo cuando un marcador de posición necesite valores del registro como la fecha de creación, el comentario o el indicador de concesión.

```php
<?php
if (!defined('PHPWCMS_ROOT')) {
    die('You Cannot Access This Script Directly, Have a Nice Day.');
}

function myCpInfo(string $text, array &$data): string
{
    if (str_contains($text, '{CPINFO}')) {
        $info = 'ID ' . (int)$data['acontent_id'];
        $text = str_replace('{CPINFO}', $info, $text);
    }
    return $text;
}

register_cp_trigger('myCpInfo');
```

Campos de registro útiles incluyen `acontent_id`, `acontent_type`, `acontent_created`, `acontent_comment` y `acontent_granted`. El registro de disparadores admite modos de ordenación (`FIRST`, `LAST`, `RFIRST`, `RLAST`) y se ejecuta desde un script init o de renderizado.

## Depurar valores {/* #debugging-values */}

- `dumpVar($value)` imprime un volcado legible de cualquier valor; úsalo temporalmente solo en una copia de desarrollo.
- `memory_usage.php` muestra cuánta memoria consume un renderizado.
- `menuStructure.php` vuelca `$LEVEL_ID` y datos de estructura.
- Para comprobaciones rápidas, añade un script de renderizado temporal que añada un comentario a `$content['all']` y después quítalo.

Nunca actives PHP en línea en partes de contenido para depurar en un sitio con varios editores. Consulta [Migrar desde phpwcms 1.x](migrating-from-1x.md).

## Lo que has aprendido {/* #what-you-learned */}

- Cómo activar los scripts incluidos sin tocar archivos del núcleo.
- Qué ejemplo cubre qué tarea común.
- Cómo escribir un script de renderizado seguro y un disparador de parte de contenido.

## Pasos siguientes {/* #next-steps */}

- [Consejos para integradores](integrator-tips.md)
- [Referencia de scripts de frontend](../integrator/frontend-scripts/01-frontend-scripts.md)
- [Solución de problemas](troubleshooting.md)
