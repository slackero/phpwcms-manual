---
title: Consejos para integradores
description: "Recetas de plantillas y layout para phpwcms 2.x: bloques condicionales de layout, secciones de plantilla basadas en archivos, entradas de cabecera, control de meta, etiquetas personalizadas, navegación e idiomas."
sidebar_position: 3
---

# Consejos para integradores

Recetas para creadores de plantillas: ocultar columnas vacías, mover marcado de layout a archivos, inyectar CSS y JavaScript, controlar títulos y metadatos, añadir etiquetas personalizadas y crear navegación multilingüe.

## Mostrar una columna solo cuando tiene contenido {/* #show-a-column-only-when-it-has-content */}

Cada bloque de la plantilla de layout es una sección condicional. El contenido entre `[LEFT]` y `[/LEFT]` se renderiza solo cuando el bloque izquierdo contiene contenido; `[LEFT_ELSE]…[/LEFT_ELSE]` se renderiza cuando está vacío.

```html
<div class="container">
  [LEFT]<div class="row">
    <aside class="col-lg-3">{LEFT}</aside>
    <main class="col-lg-9">{CONTENT}</main>
  </div>[/LEFT]
  [LEFT_ELSE]<main class="col-12">{CONTENT}</main>[/LEFT_ELSE]
</div>
```

Lo mismo funciona para `{HEADER}`, `{RIGHT}`, `{FOOTER}` y cada bloque personalizado: usa el nombre del bloque en mayúsculas como nombre de etiqueta y de sección. Combínalo con `[IF_CAT:id,id]` o `[LEVEL1_ID]` para restringir el marcado a niveles específicos.

Consulta [Etiquetas de layout](../integrator/layout-tags/01-layout-tags.md) para la referencia completa de bloques y secciones.

## Bloques personalizados y bloques anidados {/* #custom-blocks-and-nested-blocks */}

Un bloque personalizado se define por layout de página y lo rellenan las partes de contenido asignadas a él.

1. Añade el nombre del bloque en el campo de bloques personalizados del layout de página.
2. Usa `{BLOCKNAME}` en la sección de la plantilla de layout para ese bloque.
3. En cada parte de contenido, elige el bloque en el campo **Mostrar**.

Las partes de contenido asignadas a un bloque personalizado solo se renderizan dentro de un layout de página que define el bloque. Un nombre de bloque ausente del layout de página, por tanto, no muestra salida y no aparece en la lista de visualización de la parte de contenido.

Para bloques plegables como FAQ o acordeones, prefiere las partes de contenido [FAQ](../editor/content-parts/33-faq.md) o [Tabs](../editor/content-parts/35-tabs.md) con sus variantes de conjunto de plantillas. Usan elementos nativos `<details>` o el JavaScript propio del framework y no necesitan MooTools ni scripts personalizados.

## Mantener el marcado de layout en archivos {/* #keep-layout-markup-in-files */}

Los bloques de la plantilla de layout pueden cargar su contenido desde archivos en lugar de la base de datos. Esto facilita el versionado de layouts grandes.

1. Coloca el marcado en un archivo bajo `template/inc_cntpart/template-sections/<section>/`, por ejemplo `template/inc_cntpart/template-sections/main/default.html`.
2. Abre **Diseño → Plantillas** y edita la plantilla de layout.
3. Selecciona el archivo en el selector de archivo junto al área de texto del bloque, por ejemplo **Principal**.
4. Guarda la plantilla.

Las secciones disponibles son `head`, `header`, `main`, `footer`, `left`, `right` y `error`. Los archivos en `template-sections/` del conjunto de plantillas activo se resuelven como alternativa; los archivos del sitio prevalecen. Un bloque con un archivo seleccionado ignora el texto del campo de la base de datos, así que mantén el área de texto vacía para evitar confusión.

## Secciones de plantilla y marcadores de comentario {/* #template-sections-and-comment-markers */}

Además de las secciones de corchetes, phpwcms entiende marcadores de comentario HTML para rangos de plantilla:

```html
<!--NO_PRINT_START//-->
<p>This is visible on the website but omitted in print and PDF output.</p>
<!--NO_PRINT_END//-->

<!--IF_LIST_MODE_START//-->
<p>Only shown when the level lists articles.</p>
<!--IF_LIST_MODE_END//-->

<!--SEARCH_HIGHLIGHT_START//-->
<p>Shown only when search terms are highlighted.</p>
<!--SEARCH_HIGHLIGHT_END//-->
```

La salida de impresión cambia a `print_layout.css`; la plantilla de layout de impresión es la que lleva el indicador de impresión. Las secciones `[LOGGED_IN]…[/LOGGED_IN]` y `[LOGGED_OUT]…[/LOGGED_OUT]` muestran contenido según el estado de inicio de sesión del frontend.

Prefiere las formas de corchetes `[NO_PRINT]`, `[IF_LIST_MODE]`, `[ELSE_LIST_MODE]` donde existan; la forma de comentario importa sobre todo cuando el marcador debe sobrevivir a un editor HTML.

## Añadir CSS y JavaScript desde la plantilla {/* #add-css-and-javascript-from-the-template */}

Los comentarios de cabecera colocan archivos y fragmentos en la cabecera de la página:

```html
<!-- CSS: my-styles.css -->
<!-- CSS: {TEMPLATE}inc_css/specific/my-styles.css -->
<!-- JS: fancybox -->
<!-- JS: {TEMPLATE}inc_js/my-script.js -->
<!-- JS: ready myInit(); -->
```

- Un nombre `.css` simple se resuelve en `template/inc_css/`.
- Las rutas con `{TEMPLATE}` o una ruta relativa a la raíz se emiten tal como se escriben.
- Cualquier otro valor JS sin extensión de archivo se trata como nombre de plugin de `template/lib/jquery/plugin/`.
- El JS en línea que contiene `;`, `//` o `/*` se emite una vez; antepón `ready`, `domready` o `onload` para envolverlo en un manejador DOM-ready.
- Se permiten URL remotas con un hash de integridad opcional `|sha384-…`.

La [referencia de etiquetas de layout](../integrator/layout-tags/01-layout-tags.md#comments-head-injection-and-language-blocks) enumera los detalles.

## Metadatos y títulos de página {/* #meta-data-and-page-titles */}

phpwcms crea automáticamente las etiquetas de título, descripción, palabras clave, URL canónica, Open Graph y Twitter Card.

- Rellena los campos de título, descripción y palabras clave en niveles de estructura y artículos. Los valores del artículo sobrescriben los valores del nivel.
- Elimina las etiquetas `<title>`, `description` o `keywords` codificadas a mano del campo **Cabecera HTML** de la plantilla de layout. Las etiquetas automáticas solo se añaden cuando la plantilla no las define ya.
- Sobrescribe o añade metaetiquetas desde un script de renderizado con `set_meta()`:

```php
<?php
if (!defined('PHPWCMS_ROOT')) {
    die('You Cannot Access This Script Directly, Have a Nice Day.');
}

set_meta('robots', 'noindex,follow');
set_meta('description', 'Custom description for this page');
set_meta('Content-Language', 'en', true); // http-equiv
```

Para cambiar el formato del título, activa el ejemplo incluido `customPageTitle.php`: compone el título a partir del nombre del nivel, el título del layout y el título del artículo.

Detalles: [Ajustes SEO](../administrator/seo-settings/01-seo-settings.md) y [Etiquetas de meta y cabecera](../integrator/replacement-tags/07-meta.md).

## Clase de body por artículo desde palabras clave {/* #per-article-body-class-from-keywords */}

Los artículos pueden añadir una clase CSS al elemento `<body>` almacenando un token `*CSS-…*` en las palabras clave del artículo. phpwcms elimina el token de las palabras clave meta generadas automáticamente.

1. Coloca `*CSS-dark*` en el campo de palabras clave del artículo.
2. Activa este script de renderizado en `template/inc_script/frontend_render/`:

```php
<?php
if (!defined('PHPWCMS_ROOT')) {
    die('You Cannot Access This Script Directly, Have a Nice Day.');
}

if (!empty($content['all_keywords']) && str_contains($content['all_keywords'], '*CSS-dark*')) {
    $template_default['body']['class'] = 'theme-dark';
}
```

La etiqueta body lee entonces `<body class="theme-dark">`. Para añadir también el ID del nivel, activa el script init incluido `inject_body_id.php`: rellena `$content['body_id']` con el ID de estructura de primer nivel, y la etiqueta body lo añade al id y al atributo class cuando están definidos. Termina el valor de clase con un espacio en ese caso, por ejemplo `'theme-dark level-'`, para obtener `<body class="theme-dark level-2">`. Para estilizar solo la sección, `inject_body_id.php` por sí solo es más simple —define el ID del nivel como id del body.

## Etiquetas de reemplazo personalizadas {/* #custom-replacement-tags */}

Un script de renderizado reemplaza sus propios marcadores de posición. La forma fiable es un reemplazo directo en la página terminada:

```php
<?php
if (!defined('PHPWCMS_ROOT')) {
    die('You Cannot Access This Script Directly, Have a Nice Day.');
}

$content['all'] = str_replace(
    '{MY_TAG}',
    html_specialchars('My value'),
    $content['all']
);
```

Registrar etiquetas en `$content['globalRT']` también funciona, pero solo cuando `parse_html_mode` está definido en `after` o `before+after`. Con el valor predeterminado `before`, la pasada de reemplazo se ejecuta antes de los scripts de renderizado y la etiqueta permanece en la página. Consulta [Scripts de frontend](../integrator/frontend-scripts/01-frontend-scripts.md).

## Navegación que comienza en el nivel actual {/* #navigation-starting-at-the-current-level */}

Los ID de nivel codificados a mano en `{NAV_LIST_UL:F,5,…}` se rompen cuando cambia el árbol. Protege la etiqueta con la etiqueta de nivel en su lugar:

```html
[LEVEL1_ID]{NAV_LIST_UL:F,{LEVEL1_ID},,act_path,active}[/LEVEL1_ID]
```

La navegación comienza entonces en el primer nivel de la ruta actual, lo que funciona para cada sección de nivel superior. Los dos parámetros finales añaden las clases de ruta activa y activa a los elementos de lista. La lista completa de parámetros está en [NAV_LIST_UL](../integrator/replacement-tags/02-nav-list-ul.md).

No actives etiquetas obsoletas para hacer funcionar etiquetas de navegación antiguas como `{NAV_TABLE_COLUMN}`. Sustitúyelas por `{NAV_LIST_UL}` más CSS.

## Plantillas multilingües y múltiples dominios {/* #multilingual-templates-and-multiple-domains */}

- Da a cada árbol de idioma su propio nivel y selecciona el idioma para niveles y artículos. Los bloques `[LANG:de]…[/LANG:de]` de las plantillas muestran texto solo para ese idioma del frontend.
- Los tokens `@@Text@@` se resuelven mediante **Diseño → Traducciones de plantillas**; consulta [Idiomas](../editor/languages/01-languages.md).
- El idioma de un nivel define automáticamente el atributo `lang` de la página.
- El idioma del frontend se elige con `?lang=de`, el idioma del contenido, la sesión, una cookie o el idioma del navegador.
- Para redirecciones basadas en navegador o dominio, activa los ejemplos incluidos `lang.init.php`, `lang_redirect.php` y `domaincheck.php`. Asignan dominios o ID de nivel superior a URL de inicio de idioma y usan redirecciones 301. Consulta [Redirigir visitantes a su idioma](../editor/languages/01-languages.md#redirect-visitors-to-their-language).
- Cuando una instalación sirve varios dominios, enuméralos en `$phpwcms['trusted_hosts']` para que los enlaces generados usen el host canónico.

## Marcado específico de dispositivo {/* #device-specific-markup */}

Con `$phpwcms['render_device'] = 1;`, las plantillas pueden contener condicionales de dispositivo:

```html
<!--if:mobile--><p>Compact mobile teaser</p><!--/if-->
<!--!if:mobile--><p>Full teaser for desktops</p><!--/!if-->
```

Combínalo con conjuntos de plantillas adaptables en lugar de crear un sitio móvil separado.

## Lo que has aprendido {/* #what-you-learned */}

- Cómo las secciones condicionales de bloque ocultan columnas vacías y restringen el marcado.
- Cómo funcionan las secciones de plantilla basadas en archivos, los marcadores de comentario y los comentarios de cabecera.
- Cómo controlar metadatos, etiquetas personalizadas y clases de body desde un script de renderizado.
- Cómo crear navegación relativa al nivel y plantillas multilingües.

## Pasos siguientes {/* #next-steps */}

- [Recetas de scripts de frontend](frontend-scripts.md)
- [Sistema de plantillas](../integrator/templates/01-template-system.md)
- [Etiquetas de reemplazo](../integrator/replacement-tags/01-overview.md)
