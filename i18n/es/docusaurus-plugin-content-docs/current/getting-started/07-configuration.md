---
title: Configuración y entorno
description: "Descubre dónde guarda phpwcms su configuración, qué archivos crea el asistente de configuración y qué ajustes del entorno importan para un sitio estable."
sidebar_position: 3
---

# Configuración y entorno

La mayoría de los ajustes de phpwcms se editan en el backend, en **Sistema → Configuración**. Algunas cosas residen en archivos: el archivo de configuración generado, los ajustes de plantilla propiedad de la instalación, el directorio de almacenamiento privado y las reglas del servidor web. Esta página explica cómo encajan estas piezas.

## Qué vas a hacer {/* #what-you-will-do */}
- Entender qué archivos de configuración existen y cuáles te pertenecen.
- Aprender qué contiene el directorio de almacenamiento privado.
- Comprobar el entorno del servidor y las reglas que lo protegen.
- Encontrar los ajustes que solo existen en `conf.inc.php`.

## Dónde reside la configuración {/* #where-configuration-lives */}
| Lugar | Qué se guarda ahí | Quién lo cambia |
| --- | --- | --- |
| **Sistema → Configuración** | Ajustes habituales: valores del sitio, rutas, caché, imágenes, correo electrónico, SEO y valores predeterminados del editor | Administradores en el backend |
| `include/config/conf.inc.php` | La configuración completa generada por el asistente de configuración. Contiene todos los valores del backend y opciones adicionales sin campo en el backend | El asistente de configuración y, después, ediciones manuales si es necesario |
| `include/config/dist.conf.inc.php` | La plantilla incluida de la configuración; documenta cada clave y valor predeterminado | Solo las versiones de phpwcms |
| `include/config/conf.template_default.inc.php` | Clases, marcado y formatos de fecha usados por las plantillas | Copia de la instalación; edítala para un cambio de marcado en todo el sitio |
| `include/config/conf.indexpage.inc.php` | Copia legible de los ajustes de la página de inicio | La reescribe el backend; nunca la edites a mano |
| `include/config/feeds.ini.php`, `sitemap.custom.ini`, `sitemap.custom.php`, `iptc.inc.php` | Nombres de feeds, URL personalizadas del mapa del sitio y valores predeterminados de IPTC | Edítalos directamente |
| Almacenamiento privado (`storage_path`) | Archivos temporales, caché, registros, copias de seguridad y archivos de formularios subidos | phpwcms en tiempo de ejecución |

El asistente de configuración escribe `conf.inc.php` y crea los archivos de la instalación a partir de sus plantillas `dist.*`. El actualizador nunca sobrescribe `conf.inc.php` ni los archivos propiedad de la instalación en `include/config/`. Un archivo que elimines allí no se vuelve a crear con las actualizaciones.

:::tip
Trata `include/config/conf.inc.php` como datos del sitio: haz una copia de seguridad con cada actualización y mantenlo fuera del control de versiones cuando contenga contraseñas de bases de datos.
:::

## Archivos de configuración propiedad de la instalación {/* #installation-owned-configuration-files */}
Estos archivos se crean una sola vez con el asistente de configuración a partir de las plantillas `dist.*` que se incluyen junto a ellos. Las copias existentes nunca se sobrescriben y las actualizaciones no las tocan.

- `conf.indexpage.inc.php`: reflejo de los ajustes de la página de inicio. Una vez que el nivel de índice existe en la base de datos, el backend es la fuente de verdad y reescribe este archivo en cada guardado.
- `conf.template_default.inc.php`: valores predeterminados de plantilla como clases del body, marcado de imágenes y formatos de fecha. Pertenece a la instalación y sobrevive a las actualizaciones.
- `feeds.ini.php`: configuración de los feeds.
- `sitemap.custom.ini` y `sitemap.custom.php`: URL y entradas personalizadas para el mapa del sitio XML.

`iptc.inc.php` es opcional y no lo crea el asistente. Copia `include/config/dist.iptc.inc.php` a `include/config/iptc.inc.php` cuando necesites valores predeterminados de metadatos IPTC; el entorno de ejecución solo carga ese nombre exacto.

Para cambiar los valores predeterminados de plantilla de un layout o nivel de estructura concreto, no edites el archivo global. Usa en su lugar un archivo de sobrescritura. El directorio del sitio `template/inc_settings/template_default/` se busca antes que los ajustes del conjunto de plantillas, y los ajustes por nivel se seleccionan en el campo **Configuración** del nivel. Consulta [Valores predeterminados de plantilla](../integrator/templates/04-template-defaults.md) para conocer el orden de carga, las claves y el array `settings`.

## Almacenamiento privado {/* #private-storage */}
El directorio de almacenamiento privado se encuentra fuera de la raíz del documento. Su ubicación predeterminada es `../phpwcms-storage`, junto a tu directorio web; el asistente crea este árbol con permisos restrictivos y las reglas del servidor incluidas bloquean el acceso web.

| Carpeta | Uso |
| --- | --- |
| `tmp/` | Archivos temporales, archivos temporales de mPDF y marcadores de revisión como `r565.checked.tmp` |
| `cache/` | Datos en caché, como el archivo del mapa del sitio XML |
| `log/` | Archivos de registro, incluido `phpwcms_db_error.log` cuando el registro de la base de datos está activado |
| `backup/` | Volcados de la base de datos y copias de archivos creadas por el actualizador integrado |
| `form/` | Archivos subidos mediante formularios, servidos solo a través de enlaces firmados |

Cambia la ubicación en **Sistema → Configuración**, en **Rutas**, o en `$phpwcms['storage_path']`. El directorio debe permanecer fuera de la raíz del documento y ser escribible por el usuario de PHP. Nunca lo apuntes dentro de `content/`.

:::warning
Las instrucciones antiguas de phpwcms 1.x mencionan `content/tmp`, `content/log` y `content/cache`. Esas rutas pertenecen al diseño de 1.x. En 2.x todo esto reside en el directorio de almacenamiento privado.
:::

## Conceptos básicos del entorno del servidor {/* #server-environment-basics */}
- **Se necesita PHP 8.5 o posterior.** Las versiones anteriores no son compatibles con la rama 2.x.
- **Base de datos:** MySQL 5.5+ o MariaDB 10.4+ con una base de datos `utf8mb4`. El asistente crea una base de datos inexistente y establece la intercalación en `utf8mb4_unicode_ci`.
- **Motor de imágenes:** se recomienda Imagick. ImageMagick, GraphicsMagick, GD2 y NetPBM funcionan como alternativas. Elige el motor en **Sistema → Configuración**, en **Imágenes y multimedia**; cambiarlo requiere vaciar la caché de imágenes.
- **Límite de memoria:** el cambio de tamaño con GD2 necesita varios bytes por píxel. Para subidas grandes, aumenta `memory_limit` o cambia a Imagick. El interruptor `gd_memcheck_off` omite la comprobación previa de memoria; úsalo solo si sabes que el servidor tiene suficiente memoria.
- **Sesiones:** se usa el manejo de sesiones propio de PHP. Las sesiones del frontend están desactivadas salvo que se use el inicio de sesión en el frontend.
- **HTTPS:** sirve el backend mediante HTTPS y mantén coherente el esquema de la URL del sitio. Los esquemas mezclados rompen las acciones del backend con un error CSRF.

## Configuración del servidor web {/* #web-server-configuration */}
El paquete contiene conjuntos de reglas correspondientes para Apache (`_.htaccess`), Nginx (`nginx.conf`) e IIS (`web.config`). Hacen tres tareas:

1. Reescribir URL amigables hacia phpwcms.
2. Bloquear el acceso directo a los archivos internos de `include/`, a los archivos de configuración, a los archivos ocultos, a las carpetas privadas de plantillas (`tmpl/`, `custom/`, `module/`) y a la carpeta de almacenamiento privado.
3. Denegar la ejecución de PHP en `content/`, `upload/`, `filearchive/`, `picture/` y `template/`, manteniendo accesibles los puntos de entrada deliberados del navegador, como los scripts de acciones del backend y el servicio de imágenes redimensionadas.

Conserva las exclusiones de directorios reales (`include/`, `img/`, `template/`, `content/`, `upload/`, `filearchive/`) en tus reglas de reescritura. Sin ellas, las URL reescritas rompen acciones y recursos del backend.

Para Nginx, adapta el bloque de servidor de `nginx.conf`; las reglas equivalentes de Apache están en `.htaccess`.

## Ajustes que solo residen en `conf.inc.php` {/* #settings-that-live-only-in-confincphp */}
Muchos interruptores no tienen campo en el backend. Edítalos en `include/config/conf.inc.php`; los comentarios de `include/config/dist.conf.inc.php` describen cada clave y valor predeterminado. Los más útiles:

| Ajuste | Finalidad |
| --- | --- |
| `site` | URL del sitio. Déjala vacía para detectarla a partir de la petición; establécelo para proxies o URL canónicas. |
| `root` | Nombre del subdirectorio cuando phpwcms no está instalado en la raíz del documento. |
| `storage_path` | Ubicación del directorio de almacenamiento privado. |
| `trusted_hosts`, `trusted_proxies` | Nombres de host canónicos y rangos CIDR de proxies o CDN cuyas cabeceras reenviadas puedan considerarse fiables. |
| `login.php` | Nombre del script de inicio de sesión del backend. Cambiarlo requiere reglas de servidor correspondientes. |
| `set_article_active`, `set_category_active`, `set_news_active` | `0` crea los artículos, niveles o entradas de noticias nuevos ocultos en primer lugar, lo que hace más segura la edición de borradores. |
| `frontend_edit` | `1` añade enlaces directos de edición del backend para los usuarios con sesión iniciada. |
| `render_device` | `1` activa condicionales de dispositivo como `<!--if:mobile-->…<!--/if-->` en las plantillas. |
| `js_in_body` | `1` mueve las etiquetas de script justo antes de `</body>`. |
| `preserve_image_name` | Conserva el nombre de archivo original de las imágenes redimensionadas. |
| `responsive` | `1` mantiene las imágenes en el ancho solicitado en lugar de limitarlas al ancho de la columna de contenido. |
| `reserved_alias`, `force301_id2alias`, `force301_2struct`, `canonical_off` | Protección de alias, redirecciones canónicas y comportamiento de la etiqueta canónica. Consulta [Ajustes SEO](../administrator/seo-settings/01-seo-settings.md). |
| `log_404error`, `db_errorlog` | Registra los errores 404 para el editor de redirecciones y registra las consultas y errores de la base de datos en la carpeta privada de registros. Desactiva ambos después de diagnosticar. |
| `parse_html_mode` | Controla cuándo se ejecutan la capa de marcado de texto y los pares de reemplazo personalizados: `before` (predeterminado), `after` o `before+after`. |
| `enable_GDPR` | Anonimiza las direcciones IP almacenadas y admite la gestión de consentimiento. Activado de forma predeterminada. |
| `SMTP_*` | Transporte de correo, incluido OAuth2 para Microsoft 365 y Google. Es preferible usar el grupo **Correo electrónico** en **Sistema → Configuración**; consulta [Consejos y solución de problemas para administradores](../tips/administrator-tips.md). |

### Modo de edición en el frontend {/* #frontend-edit-mode */}
Con `frontend_edit = 1` en `conf.inc.php`, phpwcms añade pequeños enlaces de edición al frontend mientras un usuario del backend tiene la sesión iniciada en el mismo navegador. El enlace lleva un token CSRF y abre la página correspondiente del backend en una ventana nueva (`target="backend"`).

- Los administradores (modo 2) obtienen enlaces al artículo, su resumen, el nivel de estructura, cada parte de contenido, las entradas de noticias y las partes de contenido de módulos.
- Los editores (modo 1) obtienen los mismos tipos de enlace, pero los enlaces de partes de contenido y módulos solo aparecen en artículos de su propiedad.
- Los visitantes anónimos y los navegadores sin sesión del backend no ven enlaces de edición, aunque el interruptor esté activado.

Los enlaces usan las clases `fe-link fe-<type>` y cargan `frontend_edit.css` y una hoja de estilos de FontAwesome en la página. Desactiva el interruptor en sitios de producción cuando los editores no necesiten los enlaces.

:::caution
No actives `enable_deprecated`, `allow_cntPHP_rt` ni `enable_inline_php` a la ligera. Las etiquetas obsoletas son funciones eliminadas y el PHP en línea concede ejecución completa de PHP a cualquiera que pueda editar contenido. Consulta [Migrar desde phpwcms 1.x](../tips/migrating-from-1x.md).
:::

## Editar `conf.inc.php` de forma segura {/* #editing-confincphp-safely */}
1. Descarga una copia del archivo antes de cambiarlo.
2. Guárdalo como UTF-8 simple sin marca de orden de bytes (BOM). El archivo debe empezar con `<?php`; sin línea en blanco ni espacio antes de él.
3. Mantén la sintaxis de PHP válida; un error de sintaxis produce una página en blanco. Activa temporalmente la visualización de errores solo durante el diagnóstico: consulta [Solución de problemas](../tips/troubleshooting.md).
4. Sube el archivo y recarga el backend o el frontend.
5. Elimina después las líneas temporales de depuración y guarda la copia de seguridad con los datos del sitio, no en la raíz web.

:::note
La mayoría de los ajustes se pueden cambiar en el backend. Usa primero **Sistema → Configuración** y edita el archivo solo para las claves sin campo. Los cambios del backend también se guardan en `conf.inc.php`, así que mantén actualizada tu copia de seguridad antes de editar el archivo a mano.
:::

## Lo que has aprendido {/* #what-you-learned */}
- Qué archivos de configuración existen, quién los escribe y cuáles sobreviven a las actualizaciones.
- Qué contiene el directorio de almacenamiento privado y dónde está.
- Qué requisitos del servidor importan y qué reglas protegen la instalación.
- Qué ajustes requieren todavía editar `conf.inc.php`.

## Próximos pasos {/* #next-steps */}
- [Estructura de directorios](08-directory-structure.md) — la disposición completa de archivos de una instalación.
- [Panel de administración](../administrator/admin-panel/01-admin-panel.md) — grupos de configuración en el backend.
- [Iniciar sesión en el backend](02-login.md) — primer inicio de sesión después de la configuración.
