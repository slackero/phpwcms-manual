---
title: Etiquetas de reemplazo
description: Explica qué son las etiquetas de reemplazo, dónde funcionan y cómo se organizan los grupos de etiquetas.
sidebar_position: 1
---

# Etiquetas de reemplazo

Las etiquetas de reemplazo son marcadores `{NAME}` o `{NAME:parameter}` que phpwcms resuelve en HTML, texto o valores generados. Son la capa del desarrollador de plantillas entre el contenido sin procesar y la página terminada. phpwcms las resuelve al final de la solicitud, después de que se haya renderizado cada parte de contenido, así que una etiqueta colocada en cualquier parte de una plantilla —o pegada en un campo de contenido— recibe el mismo tratamiento.

## Dónde funcionan las etiquetas de reemplazo {/* #where-replacement-tags-work */}

Todo lo que produce el renderizador acaba en una única cadena de página ensamblada, y la pasada de reemplazo se ejecuta sobre esa cadena. Por tanto, las etiquetas funcionan en cualquier lugar donde puedas escribir texto de plantilla:

- **Plantillas de layout** — el esqueleto de página gestionado en el panel de administración.
- **Plantillas de partes de contenido** — plantillas del conjunto de plantillas activo, plantillas personalizadas y los valores predeterminados incluidos.
- **Código de cabecera y pie del backend de una plantilla** — los campos de bloque `HEADER` y `FOOTER` almacenados en el registro de la plantilla.
- **Bloques personalizados** — bloques adicionales que define una plantilla de layout.
- **Campos de nivel de estructura y de artículo** — por ejemplo palabras clave del nivel o un valor canónico personalizado.

Las etiquetas de bloque de layout como `{CONTENT}`, `{HEADER}`, `{LEFT}`, `{RIGHT}` y `{FOOTER}` se rellenan directamente desde la pila de artículos renderizada antes de que se ejecute la pasada de reemplazo. Consulta las [etiquetas de layout](../layout-tags/index.md) para esas.

## Sintaxis {/* #syntax */}

| Forma | Finalidad |
| ---- | ------- |
| `{NAME}` | Etiqueta simple sin parámetros. |
| `{NAME:parameter}` | Etiqueta con un parámetro. |
| `{NAME:a,b,c}` | Etiqueta con parámetros separados por comas; deja vacíos los parámetros finales (`,,`) cuando los omitas. |
| `[NAME]…[/NAME]` | Sección que conserva su contenido cuando existe un valor o condición. |
| `[NAME_ELSE]…[/NAME_ELSE]` | Sección que conserva su contenido cuando el valor o la condición no existe. |
| `<!--NAME_START//-->…<!--NAME_END//-->` | Marcadores de sección de comentario; el contenido interior se conserva o se elimina como un todo. |
| `[comment]…[/comment]` | Se elimina antes de la pasada de reemplazo; úsalo para explicaciones o para ocultar marcado. |

Los parámetros se separan con comas a menos que una etiqueta documente un separador diferente. No envuelvas nombres de clase ni valores entre llaves. Los nombres de etiqueta distinguen mayúsculas de minúsculas: escribe `{SITE}`, `{TEMPLATE}`, `{DATE_LONG}`, `{NAV_LIST_UL:…}` y `{SHOW_CONTENT:…}` exactamente como se muestra. Los bloques de plantilla renderizados por el motor de plantillas de partes de contenido, como `[IMAGE]…[/IMAGE]`, y la etiqueta `{URL:…}` coinciden sin distinguir mayúsculas de minúsculas; todas las demás etiquetas y bloques, incluidos `{SOCIAL_SHARE}` y `[PRINT]`, distinguen mayúsculas de minúsculas.

## Orden de procesamiento {/* #processing-order */}

phpwcms renderiza todas las partes de contenido del artículo actual (o la lista de artículos del nivel), ensambla el layout y después resuelve la página en este orden:

1. Bloques `[404]…[/404]` y `[404_ELSE]…[/404_ELSE]`.
2. Renderizado del layout o layout de impresión; `{CONTENT}` se sustituye por el contenido renderizado, `{CURRENT_URL}` en modo de impresión.
3. Bloques personalizados: `{KEY}` rellenado con el valor del bloque, envuelto por `[KEY]…[/KEY]` y `[KEY_ELSE]…[/KEY_ELSE]`.
4. Bloques `[comment]…[/comment]` eliminados.
5. Marcadores de pestaña de partes de contenido.
6. Secciones `[IF_LIST_MODE]` y `[ELSE_LIST_MODE]`.
7. Condicionales de dispositivo `<!--if:…-->…<!--/if-->` (primera pasada).
8. `{CURRENT_ARTICLEID}` y `{CURRENT_CATEGORYID}`.
9. `[LEVEL<n>_ID]…[/LEVEL<n>_ID]` con `{LEVEL<n>_ID}`.
10. Secciones `[IF_CAT:id,id]` y `[IF_NOTCAT:…]` con `{IF_CAT_ID}` y `{IF_NOTCAT_ID}`.
11. `{SHOW_CONTENT:…}`.
12. `{SITE}` y `{TEMPLATE}`; después las etiquetas de PHP en línea cuando PHP en línea está habilitado.
13. `{BREADCRUMB…}`, después `{NAV_LIST_UL:…}`, después etiquetas de navegación obsoletas cuando el modo obsoleto está definido.
14. Etiquetas fijas de fecha y hora: `{DATE_LONG}`, `{DATE_MEDIUM}`, `{DATE_SHORT}`, `{DATE_ARTICLE}`, `{TIME_LONG}`, `{TIME_SHORT}`, `{TIME_ARTICLE}`.
15. Marcadores de posición del formulario de búsqueda `###search_input_###`.
16. `{RELATED:…}`, `{NEW:…}`, `{RSSIMG}`, `{KEYWORD:…}`, `{URL:…}`, `{BROWSE:…}`.
17. La capa de marcado de texto —BBCode, Markdown y formato de entrada similar— más todos los pares de reemplazo globales registrados. La opción de configuración `parse_html_mode` decide si se ejecuta aquí (vacío o `before`, el valor predeterminado), más tarde (`after`) o dos veces (`before+after`).
18. Scripts de renderizado del frontend y renderizados del frontend de módulos; los scripts pueden añadir aquí sus propios pares de reemplazo globales.
19. Condicionales de dispositivo (pasada final), PHP en línea de nuevo, `{LAZY_LOADING}`.
20. Meta automática `description` y `keywords`, Open Graph y Twitter Cards, y la meta `generator`.
21. Enlaces `[PRINT]` y `[PRINT_PDF]`, después `{AUTHOR}`, la familia `{DATE:…}` y `{CATEGORY}`.
22. `{SOCIAL_SHARE…}` y comentarios de inyección de cabecera para JS y CSS.
23. Paginación de partes de contenido: `{CP_PAGINATE}`, `{CP_PAGINATE_PREV}`, `{CP_PAGINATE_NEXT}`, `{CP_PAGINATE_CLASS}` y `[CP_PAGINATE_MENU]`.
24. Secciones `LOGGED_IN` y `LOGGED_OUT`, conversión `[HTML]` y `[HTML_SPECIAL]`.
25. Consentimiento de cookies, códigos de seguimiento, reescritura de URL de alias, bloques de idioma `[LANG:xx]` y tokens `@@Text@@`.
26. Limpieza tardía de `[comment]…[/comment]` y eliminación de comentarios HTML en línea ordinarios.
27. Ensamblaje del documento: doctype con `{DOCTYPE_LANG}`, base href, `title`, archivos CSS, código de cabecera personalizado, etiqueta body y JS del body.

Las etiquetas fijas `{DATE_*}` y `{TIME_*}` y la familia paramétrica `{DATE:…}` se ejecutan sobre toda la página, así que las etiquetas de fecha se resuelven en cualquier lugar —layout, cabecera y pie, y salida de partes de contenido por igual—.

## Etiquetas de reemplazo personalizadas {/* #custom-replacement-tags */}

Un script de renderizado del frontend registra sus propias etiquetas añadiendo pares de clave y valor a la lista de reemplazo global:

```php
$content['globalRT']['{MY_TAG}'] = 'replaced with this';
```

Los pares se aplican con reemplazo de cadenas simple durante la capa de marcado de texto y después de los scripts, así que mantén la clave como cadena literal con llaves. Un script de renderizado del frontend vive en la carpeta de scripts activa y se ejecuta en cada solicitud del frontend.

## Ejemplos {/* #examples */}

Etiqueta en una plantilla de layout:

```html
<footer>&copy; {DATE_LONG} — {SITE}</footer>
```

Guarda de sección alrededor de un valor opcional:

```
[AUTHOR]<p>{AUTHOR}</p>[/AUTHOR]
```

## Grupos de etiquetas {/* #tag-groups */}

| Página | Grupo |
| ---- | ----- |
| [NAV_LIST_UL](02-nav-list-ul.md) | navegación ul/li desde el árbol de estructura |
| [Etiquetas de sitio y servidor](03-site.md) | `{SITE}`, `{TEMPLATE}`, `{IP}`, `{LAZY_LOADING}` |
| [SHOW_CONTENT](04-show-content.md) | incrustar artículos y partes de contenido |
| [Etiquetas de artículo](05-article.md) | `{AUTHOR}`, `{CATEGORY}`, campos de resumen del artículo |
| [Paginación de partes de contenido](06-cp-paginate.md) | `{CP_PAGINATE}` y etiquetas relacionadas |
| [Etiquetas de meta y cabecera](07-meta.md) | título de página, canónico, Open Graph, `{DOCTYPE_LANG}` |
| [Fecha y hora](08-date-time.md) | familia `{DATE_*}`, `{TIME_*}`, `{DATE:…}` |
| [Funciones de inicio de sesión](09-login-functions.md) | `LOGGED_IN`/`LOGGED_OUT`, etiquetas de inicio de sesión del frontend |
| [RSS](10-rss.md) | `{RSSIMG}`, enlaces de feed |
| [Funciones y etiquetas varias](11-functions-misc.md) | `{NEW}`, `{RELATED}`, `{BROWSE}`, `{URL}`, `{BREADCRUMB}`, formulario de búsqueda, bloques de idioma, `@@Text@@` |

## Etiquetas de reemplazo obsoletas {/* #deprecated-replacement-tags */}

Las siguientes etiquetas aún existen pero solo se renderizan cuando el modo obsoleto está habilitado en el archivo de configuración:

- Navegación: `{NAV_LIST}`, `{NAV_LIST_TOP}`, `{NAV_LIST_CURRENT}`, `{NAV_ROW}`, `{NAV_ROW:…}`, `{NAV_TABLE_SIMPLE}`, `{NAV_TABLE_COLUMN}`
- Imágenes: `{RANDOM:…}`, `{RANDOM_GIF:…}`, `{RANDOM_JPEG:…}`, `{RANDOM_PNG:…}`, `{IMAGE:…}`, `{IMAGE_LEFT:…}`, `{IMAGE_RIGHT:…}`, `{IMAGE_CENTER:…}`

Otros dos comportamientos heredados no dependen de ese interruptor: `{GT:…}` solo se renderiza cuando está definida la opción del módulo de traducción de Google, y las URL heredadas de imágenes redimensionadas se reescriben a la ruta de redimensionado actual en la salida. No uses etiquetas obsoletas en plantillas nuevas.

## Véase también {/* #see-also */}

- [NAV_LIST_UL](02-nav-list-ul.md)
- [SHOW_CONTENT](04-show-content.md)
- [Funciones y etiquetas varias](11-functions-misc.md)
- [Etiquetas de layout](../layout-tags/01-layout-tags.md)
