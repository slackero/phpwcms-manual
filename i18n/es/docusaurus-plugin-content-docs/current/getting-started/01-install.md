---
title: Instalar phpwcms
description: "Prepara el servidor, sube los archivos e inicia el asistente de configuración para una instalación nueva de phpwcms 2.x."
sidebar_position: 1
---

# Instalar phpwcms

Esta página prepara una instalación nueva de phpwcms 2.x: requisitos del servidor, archivos, permisos y ajustes del servidor web. Cuando los archivos estén en su sitio, continúa con el [recorrido ilustrado del asistente de configuración](06-install-wizard.md).

## Qué vas a hacer {/* #what-you-will-do */}
1. Comprobar el entorno del servidor.
2. Descargar y subir los archivos de phpwcms.
3. Configurar el servidor web y los permisos de directorios.
4. Abrir el asistente de configuración y terminar la instalación.
5. Eliminar el directorio `setup`.

## Antes de empezar {/* #before-you-start */}
phpwcms 2.x solo funciona en infraestructura actual. Consulta con tu proveedor de alojamiento antes de subir archivos.

| Área | Requisito |
| --- | --- |
| Servidor web | Apache 2.4, Nginx o IIS con soporte para PHP |
| PHP | 8.5 o posterior |
| Base de datos | MySQL 5.5+ o MariaDB 10.4+, con base de datos y usuario creados |
| Procesamiento de imágenes | Al menos uno de Imagick, ImageMagick CLI, GraphicsMagick, GD2 o NetPBM |
| Disco | Espacio suficiente para subidas más un directorio de almacenamiento privado fuera de la raíz web |
| HTTPS | Recomendado; ejecuta el asistente de configuración directamente mediante HTTPS |

Las extensiones de PHP necesarias son `intl`, `gd`, `iconv`, `mbstring`, `mysqli`, `fileinfo`, `xmlreader`/`libxml`/`dom`/`simplexml`, `openssl`, `zip`, `zlib` y `ctype`; `curl` y `bcmath` son necesarias para las API externas y la exportación opcional a PDF. El asistente de configuración comprueba todas ellas en su segunda página.

:::tip
Los usuarios de Docker pueden omitir la configuración de PHP y de la base de datos y arrancar en su lugar el stack incluido. Consulta [Ejecutar el stack de Docker incluido](#run-the-bundled-docker-stack).
:::

## Ejecutar el stack de Docker incluido {/* #run-the-bundled-docker-stack */}
El repositorio de código fuente de phpwcms incluye un stack de desarrollo local completo en `docker-compose.yml`. Es un entorno de desarrollo: no lo expongas tal cual en producción.

1. Clona el repositorio y entra en el directorio.
2. Inicia el stack:

   ```bash
   docker compose up -d
   ```

3. Abre el asistente de configuración en `http://localhost:8080/setup/index.php`.
4. En el paso de base de datos, introduce el host `db`, el puerto `3306`, la base de datos `phpwcms`, el usuario `phpwcms` y la contraseña `phpwcmspassword`.
5. Completa el asistente e inicia sesión en `http://localhost:8080/`.

| Servicio | Puerto en el host | Finalidad |
| --- | --- | --- |
| `web` | `8080` | phpwcms sobre Apache con el repositorio montado en `/var/www/html` |
| `nginx` | `8082` | El mismo código a través de nginx y PHP-FPM, para verificar las reglas de nginx incluidas |
| `db` | `3307` | MariaDB 10.11 con juego de caracteres predeterminado `utf8mb4` |
| `phpmyadmin` | `8081` | Interfaz de base de datos; host `db`, puerto `3306` |
| `mailpit` | `8026` web, `1026` SMTP | Captura todos los correos salientes; el stack redirige la función PHP `mail()` hacia él |

Los volúmenes con nombre `db_data` y `phpwcms_storage` conservan la base de datos y el directorio de almacenamiento privado. El directorio web es tu copia de trabajo, por lo que los cambios en el código fuente se ven de inmediato. `docker compose down` detiene el stack y conserva los volúmenes; añade `-v` para eliminarlos y empezar desde una instalación limpia.

:::note
Las imágenes de Docker incluyen PHP 8.5 con las extensiones necesarias, Imagick con soporte de solo lectura para PDF/EPS/PS/XPS, las herramientas de línea de comandos para imágenes y el correo redirigido a Mailpit. Por tanto, el correo saliente llega a la interfaz web de Mailpit en `http://localhost:8026` en lugar de a internet.
:::

:::warning
Estos valores (`rootpassword`, `phpwcmspassword`, Mailpit sin autenticación) son valores predeterminados de desarrollo. Nunca los reutilices en un servidor accesible desde internet.
:::

## Descargar y subir los archivos {/* #download-and-upload-the-files */}
1. Descarga un archivo de versión de phpwcms 2.x desde las [versiones de phpwcms](https://github.com/slackero/phpwcms/releases). Los archivos de versión incluyen el directorio vendor de Composer, por lo que no se necesita ningún paso de compilación.
2. Extrae el archivo y sube el árbol de directorios completo a tu espacio web, ya sea a la raíz del documento o a un subdirectorio como `www.example.com/phpwcms/`.
3. Mantén los nombres de los directorios tal como están. Los nombres de archivo distinguen mayúsculas de minúsculas en servidores Linux.

Instalar desde una copia de Git en lugar de un archivo de versión requiere un paso adicional. Ejecuta `composer install --no-dev --optimize-autoloader` con PHP 8.5 en el directorio de la copia antes de ejecutar el asistente.

La estructura del paquete se describe en [Estructura de directorios](08-directory-structure.md).

## Configurar el servidor web {/* #configure-the-web-server */}
phpwcms incluye archivos de configuración de servidor listos para usar en la raíz del paquete:

| Servidor | Archivo en el paquete | Uso |
| --- | --- | --- |
| Apache | `_.htaccess` | Renómbralo o cópialo a `.htaccess`. El asistente de configuración crea `.htaccess` a partir de él si no existe ninguno. |
| Nginx | `nginx.conf` | Adapta las reglas para tu bloque de servidor. |
| IIS | `web.config` | Úsalo como configuración del sitio. |

Las reglas de reescritura para URL amigables forman parte de estos archivos. Si utilizas tu propio `.htaccess`, conserva las exclusiones de directorios para `include/`, `img/`, `template/`, `content/`, `upload/`, `filearchive/` y `picture/`. Sin ellas, las URL reescritas rompen acciones y recursos del backend.

Las reglas incluidas también bloquean el acceso directo a los archivos de configuración, a los archivos internos de `include/`, a los directorios privados de plantillas y a la ejecución de PHP en las carpetas de subida. No las elimines. Mantén las reglas en su sitio y adapta solo lo que necesite tu servidor.

## Definir los permisos de directorios {/* #set-directory-permissions */}
El usuario de PHP debe poder escribir en estas ubicaciones. Es preferible que el usuario del servidor web sea el propietario a tener permisos demasiado abiertos; no se necesita `chmod 777`.

| Ruta | Finalidad |
| --- | --- |
| `content/images/`, `content/rss/`, `content/pages/` | Recursos públicos del frontend y miniaturas generadas |
| `filearchive/` | Almacenamiento privado de archivos servido mediante descargas |
| `upload/` | Área de subida por FTP |
| `template/` y `template/template_lang/` | Plantillas del sitio y traducciones |
| `include/config/` | El asistente escribe `conf.inc.php` y los archivos de configuración de la instalación |
| `include/` | Solo si se instala el complemento PDF opcional durante la configuración |
| `setup/setup.conf.inc.php` | Archivo de estado de trabajo del asistente |
| Directorio de almacenamiento privado | Por defecto `../phpwcms-storage` junto a la raíz del documento; el asistente lo crea con permisos restrictivos |

El almacenamiento privado se encuentra fuera de la raíz del documento para que los archivos temporales, cachés, registros, copias de seguridad y archivos de formularios subidos nunca se sirvan directamente. Si el directorio padre de la raíz de tu documento no se puede escribir, introduce una ruta absoluta para el almacenamiento privado en el paso de rutas del asistente.

## Ejecutar el asistente de configuración {/* #run-the-setup-wizard */}
1. Abre `https://<your-site>/setup/index.php` en un navegador.
2. Si `/setup/` redirige a la raíz del sitio, el archivo `setup/index.html` incluido tiene prioridad sobre `setup/index.php` en el orden de índice de directorios del servidor; abre en su lugar la ruta completa `setup/index.php`.
3. Sigue las ocho páginas del asistente. Cada paso está documentado con capturas de pantalla en el [recorrido por el asistente de configuración](06-install-wizard.md).
4. Ten a mano las credenciales de la base de datos y la contraseña del administrador. El asistente crea la base de datos si no existe y crea las tablas iniciales.

![El asistente de configuración de phpwcms empieza con el paso de licencia](/img/manual/install/01-license.webp)

## Después de la instalación {/* #after-installation */}
1. Elimina todo el directorio `setup` del servidor o bloquea el acceso a él a nivel de servidor web. La última página del asistente te lo recuerda.
2. Comprueba que `include/config/conf.inc.php` no se pueda leer desde el navegador. Las reglas del servidor incluidas lo bloquean; abre la URL una vez para comprobarlo.
3. Abre `https://<your-site>/login.php` e inicia sesión con la cuenta de administrador que creaste.
4. Ejecuta **Sistema → Comprobación de seguridad** y corrige cualquier hallazgo seguro que se ofrezca allí.
5. Continúa con [Iniciar sesión en el backend](02-login.md) y el [Recorrido por el backend](03-backend-tour.md).

:::warning
Nunca dejes un directorio `setup` accesible en un servidor público. Un visitante podría volver a ejecutar el instalador contra una instalación en funcionamiento.
:::

## Lo que has aprendido {/* #what-you-learned */}
- Qué entorno necesita una instalación de phpwcms 2.x.
- Qué archivos y directorios deben ser escribibles y qué partes del paquete no se deben tocar.
- Dónde se encuentra el directorio de almacenamiento privado y por qué está fuera de la raíz web.
- Cómo iniciar el asistente de configuración y qué hay que limpiar después.

## Próximos pasos {/* #next-steps */}
- [Recorrido por el asistente de configuración](06-install-wizard.md) — cada página del asistente con capturas de pantalla y explicación de los campos.
- [Configuración y entorno](07-configuration.md) — qué escribe el asistente y dónde se guardan los ajustes.
- [Actualizaciones](../administrator/updates/01-updates.md) — mantén la instalación al día.
