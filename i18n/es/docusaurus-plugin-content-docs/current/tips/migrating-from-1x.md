---
title: Migrar desde phpwcms 1.x
description: "Asigna rutas, etiquetas y funciones antiguas de phpwcms 1.x a phpwcms 2.x: ubicaciones de archivos, etiquetas de reemplazo obsoletas, PHP en línea, cambios del editor y módulos."
sidebar_position: 6
---

# Migrar desde phpwcms 1.x

La mayoría de los consejos antiguos de la comunidad, páginas de wiki y respuestas del foro describen phpwcms 1.x. Antes de seguir cualquiera de ellos, comprueba esta página: las rutas se movieron, algunas etiquetas de reemplazo son obsoletas y el PHP en línea está desactivado de forma predeterminada. Esta página asigna el mundo antiguo a phpwcms 2.x.

## Ruta antigua, ruta nueva {/* #old-path-new-path */}

| phpwcms 1.x | phpwcms 2.x |
| --- | --- |
| `config/phpwcms/conf.inc.php` | `include/config/conf.inc.php` |
| `include/inc_conf/` | `include/config/` |
| `include/inc_conf/conf.template_default.inc.php` | `include/config/conf.template_default.inc.php` |
| `phpwcms_template/inc_css/frontend.css` | `template/inc_css/frontend.css` |
| `phpwcms_template/inc_cntpart/` | `template/inc_cntpart/` |
| `phpwcms_template/inc_script/` | `template/inc_script/` |
| `include/inc_script/frontend_init/`, `frontend_render/` | `template/inc_script/frontend_init/`, `template/inc_script/frontend_render/` |
| `template/inc_default/*.tmpl` | `template/sets/legacy/tmpl/*.tmpl` para layouts existentes; los layouts nuevos usan un conjunto de plantillas |
| `template/inc_default/startup.php` | `template/startup.php` |
| `picture/upload/` y `content/images/` para miniaturas | `content/images/` para imágenes generadas; `filearchive/` para archivos subidos |
| `content/tmp/`, `content/log/`, `content/cache/` | Directorio de almacenamiento privado: `storage_path/tmp/`, `log/`, `cache/` |
| `content/form/` | Directorio de almacenamiento privado: `storage_path/form/` |
| URL `image_resized.php` | `img/cmsimage.php/WIDTHxHEIGHTxCROPxQUALITY/ID.ext` (las URL heredadas se reescriben en la salida) |
| Scripts personalizados en `config/phpwcms/` | Mantén los scripts en `template/inc_script/`; nada pertenece a `include/config/` excepto archivos de configuración |

La guía de migración del repositorio cubre la actualización de la base de datos y los archivos: [Actualizaciones](../administrator/updates/01-updates.md).

## Etiquetas de reemplazo y PHP en línea {/* #replacement-tags-and-inline-php */}

- **Etiquetas de navegación e imagen obsoletas** — `{NAV_ROW}`, `{NAV_LIST}`, `{NAV_LIST_TOP}`, `{NAV_TABLE_SIMPLE}`, `{NAV_TABLE_COLUMN}`, `{RANDOM:…}`, `{IMAGE:…}`, `{IMAGE_LEFT:…}`, `{IMAGE_RIGHT:…}` — se renderizan solo cuando `enable_deprecated` está activado. No lo actives en producción. Sustitúyelas por `{NAV_LIST_UL}`, plantillas de partes de contenido y partes de contenido de imagen. Consulta [Etiquetas de reemplazo](../integrator/replacement-tags/01-overview.md).
- **Scripts ayudantes antiguos** como `{NEWX}`, `{RELATEDX}`, `{XBROWSE…}`, `[imgx=…]` y `[downloadx…]` son scripts de usuario de la wiki. Sus funciones están integradas: `{NEW:…}`, `{RELATED:…}`, `{BROWSE:…}`, `[img=ID]` y `[download=ID]`.
- **PHP en línea en contenido** — `[PHP]…[/PHP]`, `{PHP:file}` y `{PHPVAR:…}` están desactivados de forma predeterminada. Solo se ejecutan cuando tanto `allow_cntPHP_rt = 1` como `enable_inline_php = true` están definidos en `conf.inc.php`. `enable_inline_php` concede ejecución completa de PHP a cualquiera que pueda editar contenido; nunca lo actives en un sitio con varios editores. Usa una plantilla de parte de contenido o un script de frontend en su lugar.
- **Inclusiones externas** — `{URL:…}` requiere `enable_url_rptag = true`. Las inclusiones remotas mediante `{PHP:…}` requieren `allow_remote_URL = 1`. Ambos están desactivados de forma predeterminada.
- **Etiquetas de fecha** — `{DATEX_…}` era un script de usuario. Usa las integradas `{DATE:<format>}` y `{NOW:<format>}`.
- **Ediciones de CSS de plantilla en el backend** — el editor de CSS del backend ya no existe. Edita archivos CSS en `template/inc_css/` o en el conjunto de plantillas activo y selecciónalos en la plantilla de layout.

## Cambios del editor {/* #editor-changes */}

- El editor WYSIWYG predeterminado es **TinyMCE 8**. CKEditor 4 sigue siendo seleccionable como editor heredado en el perfil de usuario. FCKeditor ya no existe; los consejos de configuración antiguos de FCK no se aplican.
- El explorador de archivos e imágenes del editor abre el centro de archivos de phpwcms mediante `filebrowser.php` y `articlebrowser.php`. El nombre de ajuste heredado `FCK_FileBrowser` sigue controlando esto.
- Los párrafos vacíos y saltos de línea finales del editor se eliminan al guardar con `wysiwyg_strip_trailing`.
- El antiguo generador de formularios de correo es heredado. Usa la [parte de contenido Form](../editor/content-parts/25-form.md) actual.

## Claves de configuración que cambiaron {/* #configuration-keys-that-changed */}

| Clave antigua | phpwcms 2.x |
| --- | --- |
| `imagick`, `imagick_path`, `use_gd2` | `image_library` (`GD2`, `Imagick`, `ImageMagick`, `GraphicsMagick`, `NetPBM`) y `library_path` |
| `compress_page` | Eliminada; la compresión del servidor web maneja gzip y Brotli |
| `gt_mod` y el módulo Graphical Text | Eliminados; `{GT:…}` ya no existe |
| `phpmyadmin` | Eliminado; usa la herramienta de base de datos de tu host |
| `cache_enabled`, `cache_timeout`, tabla `phpwcms_cache` | Sin tabla de caché de páginas. `cache_timeout` solo envía cabeceras de caché HTTP. Consulta [Caché y rendimiento](../administrator/cache-performance/01-cache-performance.md) |
| `allow_cntPHP_rt` solo para PHP en línea | Necesita `enable_inline_php = true` también; no recomendado |
| `$phpwcms['site'] = 'http://'.$_SERVER['SERVER_NAME'].'/'` | Deja `site` vacío para detección automática; define `trusted_hosts` para varios dominios |
| Editar `conf.indexpage.inc.php` a mano | Edita el nivel Home en el backend; el archivo es un espejo |
| `enable_deprecated = true` para restaurar funciones | No lo actives; migra a las etiquetas actuales |

## Módulos y complementos {/* #modules-and-add-ons */}

Los módulos de la comunidad y complementos de wiki de la era 1.x no son compatibles con 2.x. Los módulos incluidos —tienda, calendario, newsletter, anuncios, agenda de direcciones, glosario, registro SEO, estadísticas e importación de feeds— se configuran en el backend bajo **Módulos**; consulta [Módulos del administrador](../administrator/modules/index.md).

## Ejemplos de scripts de frontend {/* #frontend-script-examples */}

Los fragmentos antiguos de wiki y foro que dejaban un archivo en `include/inc_script/frontend_init/` o `frontend_render/` siguen describiendo la idea correcta. En 2.x:

- Las carpetas son `template/inc_script/frontend_init/` y `template/inc_script/frontend_render/`.
- Muchos fragmentos populares ahora se incluyen como ejemplos listos en las subcarpetas `disabled/`. Comprueba [Recetas de scripts de frontend](frontend-scripts.md) antes de portar código.
- MooTools e `initMootools()` ya no existen; los conjuntos de plantillas traen su propio JavaScript de framework o elementos nativos `<details>`.

## Requisitos de PHP {/* #php-requirements */}

Cada línea de phpwcms apunta a una generación de PHP:

| phpwcms | PHP |
| --- | --- |
| 2.0.x (desarrollo actual) | 8.5 o más reciente |
| 1.12.x (estable) | 8.2 o más reciente |
| 1.9.x (heredada) | 7.4 o más reciente |

Un servidor con un PHP más antiguo no puede ejecutar 2.x. Actualiza PHP primero o quédate en la línea correspondiente. Los consejos históricos de 1.x sobre errores de actualización de PHP 5.5 o 5.6 ya no se aplican.

## Lo que has aprendido {/* #what-you-learned */}

- Dónde se movieron los archivos, la configuración y los valores predeterminados de plantillas de 1.x.
- Qué etiquetas de reemplazo y scripts ayudantes antiguos se reemplazan por funciones integradas.
- Por qué PHP en línea y el modo obsoleto deben permanecer desactivados.
- Qué cambios de editor y módulos importan al migrar contenido.

## Pasos siguientes {/* #next-steps */}

- [Solución de problemas](troubleshooting.md)
- [Actualizaciones](../administrator/updates/01-updates.md)
- [Configuración y entorno](../getting-started/07-configuration.md)
