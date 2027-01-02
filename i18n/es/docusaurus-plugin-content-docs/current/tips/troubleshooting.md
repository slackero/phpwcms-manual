---
title: Solución de problemas
description: "Diagnostica los problemas más comunes de phpwcms 2.x: páginas en blanco, headers already sent, errores de memoria, fallos de actualización, imágenes faltantes, bucles de inicio de sesión y artículos desaparecidos."
sidebar_position: 5
---

# Solución de problemas

La mayoría de los problemas de phpwcms tienen un pequeño conjunto de causas. Esta página recopila las recurrentes del foro de soporte y muestra cómo diagnosticarlas con las rutas y herramientas de phpwcms 2.x.

## Página en blanco del frontend o del backend {/* #blank-frontend-or-backend-page */}

Repasa estas comprobaciones en orden:

1. **Un `index.html` de marcador de posición en la raíz del documento.** Los servidores web cargan `index.html` antes que `index.php`. Elimina un `index.html` proporcionado por el host en la raíz web y recarga el sitio.
2. **Versión de PHP.** phpwcms 2.x requiere PHP 8.5 o más reciente. Comprueba la versión de PHP que sirve tu host.
3. **Visualización de errores de PHP.** Un error fatal de PHP con visualización oculta produce una página en blanco. Activa temporalmente la visualización de errores añadiendo estas líneas al final de `include/config/conf.inc.php`:

```php
error_reporting(E_ALL);
ini_set('display_errors', '1');
```

Recarga la página, anota el error y elimina las líneas después. El registro de errores de PHP del servidor funciona de la misma forma y permanece activo.

4. **Error de sintaxis de configuración.** Un punto y coma o una comilla faltantes en `include/config/conf.inc.php` producen una página en blanco. Compáralo con tu copia de seguridad o restáuralo.
5. **Archivos faltantes.** Si el backend se carga pero el frontend está en blanco, comprueba que existe la plantilla de layout asignada a la página de inicio y que está presente el directorio del conjunto de plantillas seleccionado.

## "Headers already sent" o redirecciones rotas {/* #headers-already-sent-or-broken-redirects */}

`Cannot modify header information – headers already sent` significa que hubo salida antes de que phpwcms pudiera enviar cabeceras.

- Comprueba los archivos que editaste por última vez: `include/config/conf.inc.php`, archivos de sobrescritura de plantilla, scripts en `template/inc_script/frontend_init/` y `frontend_render/`.
- Guarda los archivos PHP como UTF-8 simple sin BOM. Un BOM antes de `<?php` cuenta como salida.
- Sin líneas en blanco ni espacios antes de `<?php` o después de un `?>` de cierre.
- Los scripts personalizados no deben hacer echo ni imprimir nada; editan `$content['all']` en su lugar.

## Sin memoria al redimensionar imágenes {/* #out-of-memory-while-resizing-images */}

El mensaje suele aparecer cuando GD2 redimensiona una imagen de origen grande.

1. Aumenta el `memory_limit` de PHP en el servidor o en tu panel de alojamiento.
2. Prefiere el motor Imagick en **Sistema → Configuración**, bajo **Imágenes y multimedia**.
3. Vacía la caché de imágenes después de cambiar de motor.
4. Define `gd_memcheck_off` solo cuando sepas que el servidor tiene memoria suficiente; omite la comprobación previa de memoria de phpwcms antes de redimensionar.

## Las acciones del backend fallan silenciosamente, el inicio de sesión redirige de vuelta al frontend {/* #backend-actions-fail-silently-login-redirects-back-to-the-frontend */}

Los errores de base de datos se ocultan al frontend de forma predeterminada.

1. Define `$phpwcms['db_errorlog'] = true;` en `include/config/conf.inc.php`.
2. Reproduce el problema: inicia sesión, guarda un nivel de estructura o elimina un usuario.
3. Lee el archivo de registro `phpwcms_db_error.log` en la carpeta `log/` del directorio de almacenamiento privado.
4. Corrige el error SQL informado, por ejemplo un `AUTO_INCREMENT` faltante o una tabla con el motor incorrecto, y después vuelve a desactivar el registro.

Comprueba también que el directorio de almacenamiento privado sea escribible y que el prefijo de tabla de `conf.inc.php` coincida con las tablas existentes.

## La actualización falla o el backend devuelve error 500 tras una actualización {/* #update-fails-or-the-backend-returns-error-500-after-an-update */}

1. Comprueba si hay revisiones de base de datos pendientes. Se ejecutan en el siguiente inicio de sesión en el backend; cierra la sesión por completo e inicia sesión de nuevo.
2. Si el inicio de sesión sigue fallando, elimina los archivos de marcador de revisión obsoletos `r*.checked.tmp` en la carpeta `tmp/` del directorio de almacenamiento privado y después inicia sesión de nuevo. Residen en `storage_path`, no en `content/tmp`.
3. Activa `$phpwcms['db_errorlog'] = true;` y lee el registro en la carpeta privada `log/`.
4. No importes un volcado de base de datos antiguo en una instalación más nueva; el esquema ya no coincide.
5. Para problemas mayores, usa la restauración de versión anterior en **Sistema → Actualización del sistema** o restaura tu propia copia de seguridad. Consulta [Actualizaciones](../administrator/updates/01-updates.md).

## Expulsado con "CSRF check failed" {/* #kicked-out-with-csrf-check-failed */}

El token de seguridad no coincidía, normalmente por diferencias de esquema o host.

- Inicia sesión mediante la URL exacta que configuraste, de forma coherente con `https://`.
- Deja `$phpwcms['site']` vacío para que phpwcms detecte la URL del sitio, o introduce la URL HTTPS real.
- Cuando varios nombres de host llegan a la instalación, enumera los canónicos en `$phpwcms['trusted_hosts']`.
- Comprueba las cookies: el backend necesita cookies de sesión funcionales. Asegúrate de que tu navegador las acepta para el dominio.
- La generación de imágenes rota puede abortar una página del backend antes de que se renderice el campo de token; corrige también los errores de imagen.

## Un artículo o página desapareció o devuelve 404 {/* #an-article-or-page-disappeared-or-returns-404 */}

1. **Fechas del artículo:** abre el artículo y comprueba sus campos de fecha de inicio y fin. Un artículo fuera de la ventana de fechas está oculto; una fecha de fin pasada hace desaparecer la página. Las versiones antiguas de phpwcms 1.x definían una fecha de fin predeterminada diez años después de la creación, lo que causaba exactamente esto. Los artículos nuevos de 2.x no tienen fecha de fin de forma predeterminada.
2. **Visibilidad:** comprueba que el nivel y el artículo están activos y son públicos en el árbol de estructura.
3. **Entradas de redirección:** comprueba **Administración → Enlace & Redirección** en busca de una redirección que coincida con la URL.
4. **Caché del navegador:** si cambiaste redirecciones o URL, prueba en otro navegador o vacía la caché; los navegadores recuerdan las redirecciones 301.
5. **Reglas de URL amigables:** comprueba que tus exclusiones de `.htaccess` para directorios reales están intactas.

## Faltan miniaturas {/* #thumbnails-are-missing */}

1. Abre una URL de prueba directamente: `/img/cmsimage.php/100x100x1x90/<file-id>.jpg`.
2. Si no hay salida de imagen, el motor gráfico no está disponible, el tamaño no está permitido por `cmsimage_settings` o los permisos de archivo son incorrectos.
3. Comprueba que `content/images/` es escribible.
4. Vacía la caché de imágenes después de cambiar los ajustes de motor, calidad o tamaño.
5. Las URL heredadas `image_resized.php` se reescriben en la salida; usa enlaces `cmsimage.php` para contenido nuevo.

## CSS o recursos personalizados devuelven 404 tras mover o actualizar {/* #custom-css-or-assets-return-404-after-moving-or-updating */}

- Comprueba permisos y propiedad de archivos; los archivos copiados sin permiso de lectura no se sirven.
- Comprueba el nombre exacto del archivo en Linux: los nombres de archivo distinguen mayúsculas de minúsculas.
- Las hojas de estilos seleccionadas en la plantilla de layout se buscan en `template/inc_css/`. Los recursos del conjunto de plantillas residen en `template/sets/<slug>/`.
- Vacía la caché del navegador; `cache_timeout` puede enviar cabeceras de caché de larga duración.

## Bucle de inicio de sesión del frontend o "session not writable" {/* #frontend-login-loop-or-session-not-writable */}

- PHP debe poder escribir archivos de sesión; comprueba `session.save_path` de PHP en tu panel de alojamiento.
- Deja el nombre de sesión sin definir en `conf.inc.php`; phpwcms deriva un nombre de cookie por instalación.
- La [parte de contenido Frontend login](../editor/content-parts/34-frontend-login.md) usa sesiones de PHP. Comprueba que PHP puede iniciar sesiones y escribir los archivos de sesión.
- Sirve el sitio mediante un único esquema y host para que la cookie de sesión siga siendo válida.

## Los cambios no son visibles en el navegador {/* #changes-are-not-visible-in-the-browser */}

phpwcms renderiza cada página de nuevo, así que el contenido antiguo visible normalmente procede de la caché del navegador o de un proxy.

- Comprueba las cabeceras de respuesta: `cache_timeout` envía `Cache-Control: public, max-age=…`.
- Define `cache_timeout` en `0` en **Sistema → Configuración**, bajo **Caché**, salvo que quieras páginas en caché.
- Los tamaños de imagen antiguos persisten hasta que ejecutas **Sistema → Vaciar caché de imágenes**.

## El correo no llega {/* #mail-does-not-arrive */}

Consulta la sección de correo en [Consejos para administradores](administrator-tips.md#mail-delivery-and-smtp): comprueba la dirección From y SPF/DKIM, prueba con **Enviar correo de prueba**, prueba primero el puerto 25 sin cifrado, después 587 con STARTTLS o 465 con SSL, y activa `SMTP_DEBUG` para la salida del protocolo.

## Sigue atascado {/* #still-stuck */}

- Activa temporalmente los interruptores de depuración: `db_errorlog`, `log_404error`, visualización de errores. Desactívalos todos después del diagnóstico.
- Compara con las [páginas de referencia](../index.md) de la función implicada.
- Pregunta en el [foro de soporte de phpwcms](https://forum.phpwcms.org/) con la versión de phpwcms, la versión de PHP, los pasos para reproducir y el mensaje de error exacto.

## Véase también {/* #see-also */}

- [Consejos para administradores](administrator-tips.md)
- [Migrar desde phpwcms 1.x](migrating-from-1x.md)
- [Caché y rendimiento](../administrator/cache-performance/01-cache-performance.md)
- [Actualizaciones](../administrator/updates/01-updates.md)
