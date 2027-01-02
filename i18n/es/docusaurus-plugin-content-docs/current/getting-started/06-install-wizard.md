---
title: Recorrido por el asistente de configuración
description: "Sigue el asistente de configuración de phpwcms página a página, desde la licencia y la comprobación del sistema hasta la configuración final."
sidebar_position: 2
---

# Recorrido por el asistente de configuración

El asistente de configuración instala phpwcms en el navegador. Comprueba el entorno del servidor, crea las tablas de la base de datos, configura tu cuenta de administrador y escribe el archivo de configuración. Esta página recorre las ocho páginas con capturas de pantalla.

## Qué vas a hacer {/* #what-you-will-do */}
1. Aceptar la licencia y revisar la comprobación del entorno.
2. Elegir la edición e introducir la conexión a la base de datos.
3. Crear la cuenta de administrador y configurar la URL del sitio y el correo electrónico.
4. Confirmar las rutas, los valores predeterminados de contenido y los conjuntos de plantillas.
5. Terminar con la comprobación de permisos y eliminar el directorio `setup`.

## Antes de empezar {/* #before-you-start */}
- Los archivos de phpwcms están subidos y la configuración del servidor web está lista. Consulta [Instalar phpwcms](01-install.md).
- Tienes el host, el nombre de la base de datos, el usuario y la contraseña.
- El usuario de la base de datos puede crear tablas y el asistente puede crear la propia base de datos si no existe.
- Las páginas se abren mediante HTTPS. La barra de progreso de la parte superior muestra los ocho pasos y resalta el actual.

## 1. Licencia {/* #1-license */}
Abre `https://<your-site>/setup/index.php`. La primera página muestra la Licencia Pública General de GNU. Desplaza el cuadro de la licencia hasta el final; solo entonces se activa la casilla de verificación.

1. Desplaza el texto de la licencia hasta el final.
2. Marca **I have read and accept the GNU General Public License**.
3. Haz clic en **I Agree & Continue**.

![La página de licencia con la casilla GPL aceptada y el botón de continuar](/img/manual/install/01-license.webp)

:::note
phpwcms se niega a ejecutar el asistente mientras exista `include/config/conf.inc.php`. En ese caso, esta página informa de que la instalación está bloqueada. Elimina el archivo para volver a ejecutar la configuración o ve a la página de inicio de sesión.
:::

## 2. Comprobación del sistema {/* #2-system-check */}
El asistente inspecciona el servidor y muestra insignias verdes para cada requisito que encuentra. Comprueba el servidor web, la versión de PHP (8.5 o posterior), la extensión y el controlador cliente de MySQLi, y la biblioteca sodium.

![Las comprobaciones principales del entorno con insignias de estado verdes](/img/manual/install/02-system-check.webp)

Debajo de las comprobaciones principales, el asistente muestra las herramientas de procesamiento de imágenes y sus formatos compatibles. Se requiere al menos un motor para las miniaturas. Imagick, la línea de comandos de ImageMagick, GraphicsMagick, GD y NetPBM se detectan por separado.

![Las herramientas de imagen detectadas y sus formatos compatibles](/img/manual/install/02b-system-check-tools.webp)

Revisa el resto de recomendaciones: extensiones de PHP como curl, mbstring, intl, openssl, zip y fileinfo, además del límite de memoria y los tamaños de subida. Los avisos no bloquean la instalación. El asistente solo se detiene cuando `setup/setup.conf.inc.php` no se puede escribir; sigue la indicación de la página para corregir los permisos.

Haz clic en **Continue**.

## 3. Edición {/* #3-edition */}
Elige la edición:

- **Standard Edition**: la edición gratuita GPL. Deja la clave de licencia vacía. Es la opción habitual.
- **Whitelabel Edition**: introduce la clave de licencia whitelabel firmada que recibiste. El asistente valida la clave y muestra el licenciatario, el dominio y la fecha de caducidad.

Haz clic en **Start Setup**.

![La selección de edición con Standard Edition y el campo opcional de clave whitelabel](/img/manual/install/03-edition.webp)

## 4. Base de datos {/* #4-database */}
Introduce los datos de conexión a la base de datos. El asistente mantiene la página abierta y muestra la siguiente sección después de cada **Save & Continue**.

| Campo | Qué introducir |
| --- | --- |
| **Host & Port** | Host y puerto del servidor de base de datos; los servidores locales suelen usar `localhost` y `3306`. |
| **DB Username** | Usuario de la base de datos. |
| **DB Password** | Contraseña de ese usuario. |
| **Database Name** | Nombre de la base de datos. Se crea automáticamente si no existe. |
| **Table Prefix** | Prefijo de todas las tablas de phpwcms; el valor predeterminado `phpwcms` es correcto. |
| **Persistent Connection** | Déjalo desactivado salvo que tu proveedor recomiende conexiones persistentes de MySQL. |

![El formulario de conexión a la base de datos rellenado](/img/manual/install/04-database.webp)

1. Rellena los datos de conexión y haz clic en **Save & Continue**. El asistente se conecta y muestra la versión de MySQL o MariaDB detectada.
2. En **Language & Charset Settings**, elige el idioma predeterminado del frontend y marca todos los idiomas que soportará tu sitio. La intercalación se establece en `utf8mb4_unicode_ci`; las instalaciones nuevas siempre usan UTF-8 con `utf8mb4`. Haz clic en **Save & Continue**.

![Ajustes de idioma y juego de caracteres con inglés seleccionado como idioma predeterminado](/img/manual/install/05-database-language.webp)

3. En **Database Schema Initialization**, mantén marcada la opción **Create initial phpwcms database tables** y haz clic en **Save & Continue**. El asistente informa de que las tablas se crearon correctamente.

Ahora aparece la sección **Superuser Administrator Settings**. Crea tu cuenta de administrador del backend:

| Campo | Qué introducir |
| --- | --- |
| **Admin Full Name** | Nombre para mostrar, por ejemplo `Webmaster`. |
| **Admin Username** | Nombre de inicio de sesión. |
| **Password**, **Repeat Password** | Una contraseña segura; ambas deben coincidir. |
| **Admin Email** | Dirección que recibe el correo del sistema y los enlaces de recuperación de contraseña. |

![Las tablas creadas y el formulario de la cuenta de administrador](/img/manual/install/06-admin-account.webp)

4. Rellena la cuenta y haz clic en **Save & Continue**. El asistente confirma el administrador guardado y cambia el botón a **Continue to Step 3**.
5. Haz clic en **Continue to Step 3**.

:::tip
Anota el nombre de la base de datos y el prefijo de tablas. Solo los necesitarás al restaurar una copia de seguridad o editar tablas más adelante.
:::

## 5. URL del sitio y correo electrónico {/* #5-site-url-and-email */}
El asistente detecta la URL y la zona horaria de tu sitio. Acepta los valores detectados salvo que el sitio esté detrás de un proxy o use una URL pública canónica; en ese caso, introduce la URL pública.

| Campo | Qué introducir |
| --- | --- |
| **Site Basis URL** | Dirección pública del sitio. Déjala vacía para usar la URL detectada. |
| **PHP Timezone** | Zona horaria del servidor para fechas y horas. |
| **From / Reply-To Email** | Dirección del remitente para el correo del sistema; usa una dirección de tu dominio. |
| **From / Reply-To Name** | Nombre del remitente. |
| **Mail Transport** | `PHP mail()`, **SMTP Server** o `UNIX sendmail`. SMTP es la opción fiable para la mayoría de los proveedores. |
| **SMTP Host & Port**, **Encryption**, **SMTP Username / Password** | Se muestran cuando se elige SMTP. Activa **Use SMTP Authentication** cuando el servidor requiera inicio de sesión. |

Haz clic en **Save & Continue**.

![Los ajustes de URL del sitio, zona horaria y transporte de correo](/img/manual/install/07-site-email.webp)

:::note
La mayoría de los problemas de correo proceden del transporte de correo. Si tienes dudas, deja seleccionado `PHP mail()` y cambia a SMTP más adelante en **Sistema → Configuración**, en **Correo electrónico**. La página de configuración tiene una acción **Enviar correo de prueba**.
:::

## 6. Rutas internas y almacenamiento {/* #6-internal-paths-and-storage */}
Los nombres de las rutas vienen rellenados previamente y solo hay que cambiarlos en servidores inusuales o en instalaciones en un subdirectorio. Los valores de las rutas no deben empezar ni terminar con una barra.

| Campo | Valor predeterminado | Finalidad |
| --- | --- | --- |
| **Document Root** | Ruta detectada del servidor | Ruta del servidor de la raíz del documento. |
| **phpwcms Subdirectory** | vacío | Nombre de la carpeta de instalación cuando phpwcms no está en la raíz del documento. |
| **File Archive Directory** | `filearchive` | Almacenamiento privado de archivos. |
| **Template Directory** | `template` | Plantillas del sitio. |
| **FTP Upload Directory** | `upload` | Área de subida por FTP. |
| **Private Storage Directory** | `../phpwcms-storage` | Carpeta fuera de la raíz del documento para archivos temporales, caché, registros, copias de seguridad y subidas de formularios. |
| **CDN Image URL** | vacío | Dominio CDN opcional para las imágenes renderizadas. |

![Las rutas internas y los ajustes de almacenamiento privado](/img/manual/install/08-paths.webp)

Haz clic en **Save & Continue**. El asistente crea el árbol de almacenamiento privado si no existe y se detiene cuando el directorio no se puede crear o no se puede escribir.

## 7. Valores predeterminados de contenido y medios {/* #7-content-and-media-defaults */}
Define los límites básicos y elige los conjuntos de plantillas:

| Campo | Significado |
| --- | --- |
| **Max File Upload Size** | Tamaño máximo de subida en bytes. |
| **Content Column Width** | Ancho base de la columna de contenido en píxeles. |
| **Thumbnail Dimensions** | Tamaño de las miniaturas de lista. |
| **Preview Dimensions** | Tamaño de las imágenes de vista previa y de ventana emergente. |
| **Session Timeout** | Duración de la sesión del backend en segundos. |
| **Template Sets & Page Layouts** | Layouts de página marcados que se instalan como plantillas de layout; todos los conjuntos modernos ofrecen **Full width**, **Left sidebar** y **Right sidebar**. |
| **Install mPDF addon and enable frontend PDF export** | Opcional; descarga el complemento mPDF de la versión correspondiente de GitHub y activa la salida PDF. Si la descarga falla, no detiene la configuración. |
| **Graphics Engine** | Motor de imágenes usado para las miniaturas. La lista marca los motores instalados y recomendados. |
| **CLI Library Path** | Directorio de los binarios de ImageMagick o GraphicsMagick cuando se elige un motor de línea de comandos. |
| **JPEG Quality**, **WebP Quality** | Calidad de salida entre 25 y 100. |
| **Sharpen Level** | Intensidad del enfoque para los motores ImageMagick y GraphicsMagick. |

![Los límites de contenido y la selección de conjuntos de plantillas](/img/manual/install/09-media-defaults.webp)

Los tres layouts **Bootstrap 5** están marcados de forma predeterminada. El primer layout seleccionado se convierte en la plantilla predeterminada. Puedes instalar layouts de otros conjuntos de plantillas más adelante seleccionando el conjunto en la plantilla de layout; la selección de la configuración solo crea las plantillas de layout iniciales.

![Los conjuntos de plantillas restantes, la opción de exportación PDF y los ajustes del motor gráfico](/img/manual/install/09b-media-template-sets.webp)

Haz clic en **Save & Continue**.

## 8. Finalización y comprobación de permisos {/* #8-finalization-and-permissions-check */}
La última página comprueba los directorios públicos y el árbol de almacenamiento privado y muestra una insignia verde **Writable (OK)** para cada uno. Continúa para finalizar. El asistente escribe `include/config/conf.inc.php`, crea los archivos de configuración de la instalación a partir de sus plantillas `dist.*` e instala las plantillas de layout seleccionadas.

![La página de finalización con todos los directorios escribibles y el estado de la configuración](/img/manual/install/10b-finalize-status.webp)

El **Configuration Status** confirma que `conf.inc.php` se escribió en `include/config/`. El aviso **ATTENTION** te recuerda que debes eliminar o proteger el directorio `setup`. Usa **Go to Login** para iniciar sesión.

## Qué escribe el asistente {/* #what-the-wizard-writes */}
| Destino | Contenido |
| --- | --- |
| `include/config/conf.inc.php` | La configuración completa basada en tus datos. Solo se escribe cuando no existe. |
| `include/config/conf.indexpage.inc.php`, `conf.template_default.inc.php`, `feeds.ini.php`, `sitemap.custom.ini`, `sitemap.custom.php` | Copias de la instalación creadas a partir de sus plantillas `dist.*`. Los archivos existentes nunca se sobrescriben. |
| `.htaccess` | Se crea a partir de `_.htaccess` cuando la raíz del documento no tiene `.htaccess`. |
| `setup/setup.conf.inc.php` | El estado de trabajo del asistente; se elimina tras la finalización. |
| `include/vendor-mpdf/` | Complemento mPDF opcional cuando se selecciona. |
| Base de datos | Las tablas iniciales, la cuenta de administrador y las plantillas de layout seleccionadas. |

## Volver a ejecutar el asistente {/* #re-running-the-wizard */}
- El estado del asistente se guarda en `setup/setup.conf.inc.php`, por lo que puedes salir y reanudarlo.
- Para empezar de nuevo en un servidor en funcionamiento, elimina `include/config/conf.inc.php`. Entonces se detectan y reutilizan las tablas existentes de la base de datos; el asistente no las elimina.
- Cuando el navegador no puede escribir el archivo de configuración, la página de finalización ofrece descargarlo. Colócalo tú mismo en `include/config/conf.inc.php`. La descarga del archivo bloquea el asistente; elimina la línea `$NO_ACCESS = true;` de `setup/setup.conf.inc.php` para volver a activarlo.

## Lo que has aprendido {/* #what-you-learned */}
- Qué comprueba y registra cada página del asistente.
- Qué campos del asistente importan para un sitio público: URL, zona horaria, transporte de correo, ruta de almacenamiento privado y conjuntos de plantillas.
- Qué archivos escribe el asistente y cuáles deja intactos.
- Cómo reiniciar el asistente de forma segura.

## Próximos pasos {/* #next-steps */}
- [Configuración y entorno](07-configuration.md) — archivos de configuración, almacenamiento privado y conceptos básicos del entorno.
- [Iniciar sesión en el backend](02-login.md) — inicia sesión con la nueva cuenta de administrador.
- [Estructura de directorios](08-directory-structure.md) — dónde se encuentra cada archivo instalado.
