---
title: Consejos para administradores
description: "Recetas prácticas para administradores de sitios: recuperación de cuentas, redirecciones y páginas 404, control de caché, correo y SMTP, mantenimiento de imágenes, archivos de rastreadores y seguridad."
sidebar_position: 2
---

# Consejos para administradores

Recetas para operar un sitio phpwcms 2.x: recuperar una cuenta bloqueada, limpiar visitas 404, controlar la caché del navegador, conseguir que se entregue el correo, mantener las imágenes en buen estado y proteger la instalación.

## Bloqueado: restablecer la cuenta de administrador {/* #locked-out-reset-the-administrator-account */}

Las contraseñas del backend se almacenan como hashes de `password_hash()` desde phpwcms 2.x. Los nombres de inicio de sesión y las contraseñas distinguen mayúsculas de minúsculas.

Si aún puedes iniciar sesión con otro administrador, abre **Users** y restablece allí la contraseña. Si ningún administrador puede iniciar sesión, restablece la contraseña en la base de datos:

1. Genera un hash nuevo en el servidor, usando PHP 8.5:

```bash
php -r 'echo password_hash("YourNewPassword", PASSWORD_DEFAULT), PHP_EOL;'
```

2. Abre la tabla de usuarios, por defecto `phpwcms_user` (tu instalación puede usar otro prefijo de tabla), en una herramienta de base de datos.
3. Localiza la fila del administrador y reemplaza `usr_pass` con el hash completo, incluido el prefijo `$2y$…`.
4. Guarda e inicia sesión con la contraseña nueva.

:::warning
Nunca pegues un valor MD5 antiguo ni una contraseña en texto plano en `usr_pass`. Solo funciona el valor en hash. Reemplaza la contraseña temporal inmediatamente después de iniciar sesión.
:::

Las contraseñas de usuario del frontend son independientes. Los usuarios de la [parte de contenido de inicio de sesión del frontend](../editor/content-parts/34-frontend-login.md) restablecen su contraseña mediante su flujo de contraseña olvidada.

## Redirecciones y páginas 404 {/* #redirects-and-404-pages */}

phpwcms 2.x tiene un gestor de redirecciones, así que los scripts de redirección PHP antiguos ya no son necesarios.

1. Define `$phpwcms['log_404error'] = true;` en `include/config/conf.inc.php` para registrar URL faltantes.
2. Deja que los visitantes visiten las direcciones antiguas y después abre **Administración → Enlace & Redirección** en el backend.
3. Crea entradas de redirección con estado `301` para cambios permanentes, `302` o `307` para temporales. Los destinos pueden ser un nivel de estructura, artículo, alias o URL libre.
4. Vuelve a desactivar `log_404error` cuando termines.

Para una página de error personalizada, crea un artículo en un nivel oculto y dale el alias `r404`. Apunta el servidor web a él:

```apache
ErrorDocument 404 /index.php?r404
```

Ajusta la ruta para una instalación en subdirectorio. La página renderiza el bloque `[404]…[/404]` de tu plantilla, así que puede incluir un formulario de búsqueda o enlaces útiles.

Para permitir que phpwcms canonicice URL duplicadas, usa `force301_id2alias` (las URL de ID redirigen a la URL del alias) y `force301_2struct` (los artículos en niveles de un solo artículo redirigen a la URL del nivel). Ambos se describen en [Ajustes SEO](../administrator/seo-settings/01-seo-settings.md).

## Controlar la caché del navegador {/* #control-browser-caching */}

phpwcms 2.x renderiza cada página en cada solicitud. No hay tabla de caché de páginas. Los ajustes de caché solo controlan las cabeceras de caché HTTP, y con los valores predeterminados los navegadores no almacenan nada en caché.

- **En todo el sitio:** `cache_timeout` en **Sistema → Configuración**, bajo **Caché**. `0` no envía cabeceras de caché; un valor en segundos envía `Cache-Control: public, max-age=…`, `Expires`, `Last-Modified` y `Pragma`.
- **Por nivel de estructura:** el ajuste de caché del nivel sobrescribe el valor predeterminado global, o desactiva la caché para ese nivel.
- **Por artículo:** el ajuste de caché del artículo sobrescribe de nuevo.

Las páginas con inicio de sesión del frontend, formularios u otros datos de sesión envían cabeceras no-cache automáticamente.

:::tip
Si los visitantes siguen viendo contenido antiguo tras una edición, los navegadores o un proxy conservan una copia en caché. Comprueba primero las cabeceras de respuesta; define `cache_timeout` en `0` salvo que publiques intencionalmente páginas cacheables.
:::

La caché de imágenes es diferente: las miniaturas generadas son archivos en `content/images/`. **Sistema → Vaciar caché de imágenes** las elimina; se reconstruyen en la siguiente solicitud. Consulta [Caché y rendimiento](../administrator/cache-performance/01-cache-performance.md).

## Entrega de correo y SMTP {/* #mail-delivery-and-smtp */}

Abre **Sistema → Configuración**, grupo **Correo electrónico**, y usa **Enviar correo de prueba** después de cada cambio.

1. **From / Reply-To Email** debe pertenecer a tu dominio; en caso contrario los proveedores rechazan o reescriben el correo. Configura SPF y DKIM para el dominio.
2. **PHP mail()** funciona solo cuando el host lo permite. **SMTP Server** es la opción fiable.
3. Para SMTP, pide a tu proveedor el host exacto. Combinaciones comunes:
   - Puerto `25`, cifrado **Ninguno** — pruébalo primero; funciona en muchos hosts.
   - Puerto `587`, cifrado **STARTTLS (TLS)**
   - Puerto `465`, cifrado **SMTPS (SSL)**
4. Activa **Use SMTP Authentication** cuando el servidor requiera inicio de sesión e introduce usuario y contraseña.
5. Para cuentas de Microsoft 365, Exchange Online o Google, elige OAuth2 como tipo de autenticación y selecciona el proveedor. Genera el token de actualización en el servidor:

```bash
php bin/get-oauth-token.php --provider=azure --client-id=<id> --client-secret=<secret> --tenant-id=<tenant>
```

Para Google usa `--provider=google`; proporciona el ID de cliente y el secreto de tu aplicación OAuth2.

Si el correo sigue fallando, define `SMTP_DEBUG` en `1`–`4` en `include/config/conf.inc.php` para obtener salida del protocolo, reproduce el envío y elimina el ajuste después. Comprueba también que el proveedor de alojamiento no esté bloqueando el correo saliente.

:::note
El antiguo [generador de formularios de correo (antiguo)](../editor/content-parts/26-email-form-old.md) es heredado. Crea formularios nuevos con la [parte de contenido Form](../editor/content-parts/25-form.md) actual.
:::

## Protección contra spam {/* #spam-protection */}

- **Formularios:** añade un campo de protección a cada formulario. **Protección contra spam matemático** y los dos tipos de campo captcha son locales y no necesitan servicio de terceros; reCAPTCHA necesita claves. Consulta [Formulario](../editor/content-parts/25-form.md).
- **Seguimiento de formularios:** guarda remitente, hora y duración en una tabla separada y rechaza repeticiones sospechosas. Almacena datos personales; desactívalo por formulario cuando no lo necesites. `enable_GDPR` está activado de forma predeterminada y anonimiza las direcciones IP almacenadas.
- **Direcciones de correo en contenido:** activa el script de renderizado incluido `makeEmailSpamSave.php`. Ofusca los enlaces `mailto:` y las direcciones de correo escritas. La antigua etiqueta de reemplazo `{NOSPAM_EMAIL}` no existe en 2.x.
- **Libro de visitas:** las comprobaciones de inundación y tiempo forman parte de los ajustes de la parte de contenido; consulta [Libro de visitas](../editor/content-parts/28-guestbook.md).

## Mantenimiento de imágenes {/* #image-maintenance */}

**Sistema → Vaciar caché de imágenes** elimina cada archivo de imagen generado en `content/images/` e informa del recuento. Los originales en `filearchive/` permanecen intactos; las imágenes se regeneran en la siguiente solicitud.

- Cambiar la calidad JPEG o WebP, los tamaños de vista previa o el motor gráfico requiere vaciar la caché. En caso contrario los archivos antiguos con los ajustes anteriores siguen sirviéndose.
- Los ajustes de calidad se aplican tanto a GD2 como a Imagick y las herramientas de línea de comandos.
- Una URL de prueba directa aísla el proceso de redimensionado: abre `/img/cmsimage.php/100x100x1x90/<file-id>.jpg` en el navegador. Si no hay imagen, el motor no está disponible, los permisos son incorrectos o el tamaño no está permitido.
- Los administradores pueden restringir tamaños dinámicos con `cmsimage_settings`; un tamaño no listado falla entonces. `cmsimage_redirect` redirige a la URL de la imagen generada en lugar de transmitirla.

Si la lista del centro de archivos deja de cargarse tras subir una imagen, desactiva las miniaturas de la lista para tu sesión abriendo `include/inc_act/act_file.php?thumbnail=0` mientras tienes la sesión iniciada, elimina la imagen dañada y vuelve a activarlas con `?thumbnail=1`.

## Archivos de rastreadores y sitemap {/* #crawler-files-and-sitemap */}

- Copia `example.robots.txt` en `robots.txt` y adáptalo. Excluye el backend y las rutas internas. Las URL de descarga bajo `download.php` no se indexan intencionalmente; para que los archivos se indexen tendrías que exponer `filearchive/`, lo que no se recomienda.
- El mapa del sitio XML lo genera `sitemap.php`. Solo aparecen los niveles y artículos con el interruptor **Mapa del sitio** activado. Envía `https://<your-site>/sitemap.php` a los motores de búsqueda.
- El mapa del sitio se almacena en caché durante 12 horas en la carpeta `cache/` del almacenamiento privado. Elimina el archivo de caché allí para forzar una actualización tras cambios grandes.
- Las URL estáticas adicionales van en `include/config/sitemap.custom.ini` y `sitemap.custom.php`.

Los detalles están en [Ajustes SEO](../administrator/seo-settings/01-seo-settings.md).

## Colisiones de alias y nombres reservados {/* #alias-collisions-and-reserved-names */}

Los alias que chocan con nombres internos (`print`, `id`, `aid`, `page`, `r404`, `sitemap`, …) no se rechazan: phpwcms añade un sufijo como `-view`, `_20261013` o `-12`. Añade tus propios nombres bloqueados con `$phpwcms['reserved_alias']`:

```php
$phpwcms['reserved_alias'] = ['myreserved-alias', 'blocked'];
```

## Rutina de seguridad {/* #security-routine */}

1. Mantén phpwcms y PHP actualizados. Consulta [Actualizaciones](../administrator/updates/01-updates.md).
2. Después de cada actualización abre **Sistema → Comprobación de seguridad** y ejecuta *Repair safe findings*. Las actualizaciones omiten `content/`, `upload/`, `filearchive/` e `include/config/`, así que los archivos de protección de esas carpetas no se actualizan automáticamente.
3. Elimina el directorio `setup/` después de la instalación; consulta [Instalar phpwcms](../getting-started/01-install.md).
4. Informa de vulnerabilidades mediante la política de seguridad del proyecto: [SECURITY.md](https://github.com/slackero/phpwcms/blob/v2-dev/SECURITY.md) y los avisos publicados.

## Lo que has aprendido {/* #what-you-learned */}

- Cómo recuperar el acceso de administrador.
- Cómo funcionan las redirecciones, las páginas 404 y las cabeceras de caché en 2.x.
- Qué ajustes SMTP y herramientas de prueba consiguen entregar el correo.
- Cómo limpiar y diagnosticar imágenes y qué archivos de rastreadores importan.

## Pasos siguientes {/* #next-steps */}

- [Solución de problemas](troubleshooting.md)
- [Consejos para integradores](integrator-tips.md)
- [Actualizaciones](../administrator/updates/01-updates.md)
