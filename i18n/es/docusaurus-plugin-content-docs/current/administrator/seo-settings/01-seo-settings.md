---
title: Ajustes SEO
description: Configura la reescritura de URL, los alias, los enlaces canónicos, el uso compartido social y los ajustes del mapa del sitio en phpwcms.
sidebar_position: 1
---

# Ajustes SEO

Los ajustes de motores de búsqueda combinan valores de configuración del sitio con campos por página en niveles de estructura y artículos. Edita los valores del sitio en **Sistema → Configuración**, en el grupo **URL y alias**. Edita los valores por página en el formulario del nivel de estructura y en el formulario del artículo.

![El grupo de ajustes URLs & aliases en la página Configuration](/img/manual/es/seo-settings/01-urls-aliases.webp)

## URL y alias {/* #urls-and-aliases */}

Abre **Sistema → Configuración** y despliega **URL y alias**:

| Ajuste | Valor predeterminado | Efecto |
| --- | --- | --- |
| `rewrite_url` | `1` | Activa las URL reescritas. Requiere reglas de reescritura coincidentes en el servidor web. |
| `rewrite_ext` | `.html` | Sufijo de URL. Un valor de `/` produce URL que terminan con una barra. Solo se usa mientras `rewrite_url` está activado. |
| `alias_allow_slash` | `1` | Permite `/` dentro de los alias de estructura y artículo. |
| `alias_allow_utf8` | `1` | Conserva los caracteres especiales UTF-8 en los alias. El juego de caracteres debe ser UTF-8. |
| `alias_auto_path` | `0` | Crea alias a partir de la ruta de estructura, por ejemplo `folder/folder/article`. Requiere `alias_allow_slash`. |
| `allow_empty_alias` | `false` | Cuando es `true`, deja el alias vacío si el campo se deja vacío. |
| `force301_id2alias` | `false` | Redirige las solicitudes por ID de artículo o estructura al alias. |
| `force301_2struct` | `false` | Redirige al nivel de estructura cuando el nivel contiene exactamente un artículo. |
| `remove_empty_get_vars` | `true` | Elimina los parámetros GET vacíos de las URL. |
| `disable_next_prev` | `false` | Suprime las etiquetas de enlace anterior y siguiente de la paginación de partes de contenido. |

Cambia los valores y haz clic en **Guardar valores**. La reescritura de URL necesita reglas de reescritura en el servidor web. Pide ayuda a tu proveedor de alojamiento cuando las URL reescritas no se resuelvan.

`log_404error` (valor predeterminado `false`) registra las visitas 404 para que puedas crear redirecciones a partir de ellas. Está en el grupo **Valores predeterminados de contenido**, no en **URL y alias**. `reserved_alias` (valor predeterminado vacío) enumera nombres de alias que nunca pueden usarse y pertenece al grupo **Otros ajustes**.

## Cómo funciona la reescritura de URL {/* #how-url-rewriting-works */}

Con `rewrite_url = 1`, phpwcms crea los enlaces del frontend a partir del alias del nivel de estructura o del artículo en lugar de `index.php?alias`:

| `rewrite_ext` | URL generada para el alias `my/structure/article` |
| --- | --- |
| `.html` (predeterminado) | `/my/structure/article.html` |
| `/` | `/my/structure/article/` |
| Otro sufijo como `.htm` | `/my/structure/article.htm`; las reglas de servidor incluidas solo reescriben `.html`/`.phtml`, así que añade una regla de reescritura coincidente para el sufijo |
| vacío | Ruta simple `my/structure/article` sin sufijo; evita este valor y define `rewrite_url = 0` para desactivar la reescritura |

Con `rewrite_url = 0`, phpwcms emite enlaces simples `index.php?my/structure/article` y `rewrite_ext` no tiene efecto. Si falta la clave `rewrite_ext` en `conf.inc.php`, phpwcms usa `.html` como alternativa (`default.inc.php:214`).

Solo la identidad de la página (el alias) se convierte en la ruta. Los parámetros adicionales, como la paginación o los valores de filtro, permanecen como una cadena de consulta normal detrás de ella, por ejemplo `/my/structure/article/?page=2` o `/my/structure/article.html?page=2`.

El servidor web devuelve la ruta a phpwcms: la regla general `RewriteRule ^(.+)/?$ ./index.php?$1` (Apache), la correspondiente `rewrite ^/(.+)/?$ /index.php?$1` (Nginx) y la regla general `<rule>` en `web.config` (IIS) convierten `/my/structure/article/` en `index.php?my/structure/article`. phpwcms recorta las barras iniciales y finales y busca el alias en las tablas de estructura y artículos. Las configuraciones de servidor incluidas ya contienen la regla, así que un alias correcto se resuelve sin más cambios en el servidor.

La ruta de la URL es el alias. Un alias simple `article` da `/article/`; una URL de varios segmentos como `/my/structure/article/` necesita un alias que contenga barras.

## URL de estilo directorio sin .html {/* #directory-style-urls-without-html */}

Para convertir `/my/structure/article.html` en `/my/structure/article/`:

1. Abre **Sistema → Configuración** y despliega **URL y alias**.
2. Define `rewrite_ext` en `/`.
3. Mantén `alias_allow_slash` activado. El valor predeterminado es `1`.
4. Haz que los alias sean similares a rutas, con una de dos opciones:
   - Activa `alias_auto_path`. phpwcms antepone a cada alias su ruta de estructura, de modo que el nivel `my`, el nivel hijo `structure` y el artículo `article` obtienen el alias `my/structure/article`. Ejecuta después **Administración → Alias** para reconstruir los alias existentes; mantén activado **Guardar redirecciones 301 desde los alias antiguos**.
   - O introduce la ruta completa manualmente en el campo **Alias de la categoría** y en el campo **Alias** del artículo, por ejemplo `my/structure/article`.
5. Guarda la configuración y recarga una página en el frontend.

El frontend enlaza entonces `/my/structure/article/`. Las reglas incluidas para Apache, Nginx e IIS resuelven tanto la forma `.html` como la forma con barra sin cambios. No se necesita ninguna regla de servidor adicional para la barra final.

### Qué cambia tras el cambio {/* #what-changes-after-switching */}

- **Enlaces `.html` antiguos:** la regla genérica de reescritura `.html` elimina el sufijo y sigue encontrando el alias, así que los enlaces antiguos siguen funcionando pero muestran una segunda URL para la misma página. Para redirigirlos con 301, añade una regla de servidor antes de la regla genérica `.html`. Ejemplo para Apache:

  ```apache
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteRule ^(.+)\.html$ /$1/ [R=301,L,QSA]
  ```

  Nginx e IIS necesitan la redirección correspondiente antes de su reescritura genérica `.html`. **Administración → Enlace & Redirección** solo maneja solicitudes que no se resuelven a una página, así que no puede redirigir una URL `.html` que aún se resuelve. El enlace canónico de la cabecera de la página ya apunta a la URL con barra.
- **Enlaces mezclados:** las páginas cuyo alias no se reconstruyó conservan su alias de un solo segmento, así que sus enlaces emiten `/old-alias/` en lugar de `/my/structure/article/`. Reconstruye los alias en **Administración → Alias** y comprueba la vista previa antes de confirmar.
- **Alias con puntos:** mantén distintos la extensión y el alias. Con `rewrite_ext = '/'`, un punto final en un alias forma parte del alias, no es una extensión de archivo.
- **URL forzadas:** `force301_id2alias` y `force301_2struct` redirigen a la URL del alias en la forma definida por `rewrite_ext`, así que siguen el cambio.

:::tip
Prueba primero una página con el nuevo ajuste, después ejecuta **Administración → Alias** y añade las redirecciones 301 para las URL `.html` antiguas.
:::

## Reconstruir alias {/* #rebuild-aliases */}

1. Abre **Administración → Alias**.
2. Elige si conservar el segmento de alias actual o regenerarlo a partir del nombre de la categoría o del título del artículo.
3. Mantén activado **Guardar redirecciones 301 desde los alias antiguos** para que las URL antiguas sigan funcionando.
4. Envía el formulario.
5. Revisa la ventana de vista previa.
6. Confirma la vista previa en un plazo de 15 minutos.

La vista previa se renueva cuando los alias han cambiado mientras tanto. Las entradas de redirección antiguas nunca se sobrescriben. Se omiten los elementos en la papelera y la página de inicio.

## Campos SEO por página {/* #per-page-seo-fields */}

Los niveles de estructura y los artículos tienen sus propios campos SEO. Abre el formulario del nivel o el formulario del artículo en el backend para editarlos.

| Página | Campos | Resultado |
| --- | --- | --- |
| Nivel de estructura | Título de categoría, título alternativo, texto de información, palabras clave, título de página, alias, URL canónica | Meta descripción, palabras clave, título de página, enlace canónico y URL para el nivel. |
| Artículo | Título del artículo, descripción, palabras clave, alias, URL canónica, interruptor OpenGraph | Meta descripción, palabras clave, enlace canónico, datos sociales y URL para el artículo. |

Define una URL canónica explícita en el nivel o el artículo para sobrescribir el enlace canónico generado. Un valor en el artículo sobrescribe el valor del nivel. Activa el interruptor canónico del sitio en el grupo **URL y alias** para desactivar las etiquetas canónicas.

## Uso compartido social {/* #social-sharing */}

| Ajuste | Valor predeterminado | Efecto |
| --- | --- | --- |
| `set_sociallink` | por tipo | Define el estado predeterminado del uso compartido social para artículos, niveles de estructura, noticias y entradas de la tienda. El interruptor de renderizado activa o desactiva la salida OpenGraph. |
| `opengraph_imagesize` | `1200x630x0` | Tamaño de la imagen para compartir generada. |
| `twitter_site` | vacío | Identificador de la cuenta del sitio web para la etiqueta de sitio de Twitter. |

El interruptor OpenGraph por artículo y por nivel sobrescribe los valores predeterminados. La imagen para compartir usa la primera imagen social del artículo o nivel.

## Mapa del sitio y archivos de rastreadores {/* #sitemap-and-crawler-files */}

- El mapa del sitio se genera en `sitemap.php` en la raíz del documento. Añade su URL a tu robots.txt o a tu consola de búsqueda.
- Un nivel o artículo solo se incluye en el mapa del sitio cuando su casilla **Mapa del sitio** está marcada.
- La salida del mapa del sitio se almacena en caché durante 12 horas en la carpeta de caché del almacenamiento privado. Elimina ese archivo para regenerarlo de inmediato.
- Las entradas personalizadas del mapa del sitio usan las plantillas de mapa del sitio incluidas en el directorio de configuración.
- Los archivos de rastreadores incluidos en la raíz del documento son archivos simples. `example.robots.txt` es un ejemplo para copiar como `robots.txt`, mientras que `ai.txt` y `llms.txt` son archivos activos. Adáptalos a tu dominio.

:::warning
`alias_auto_path` reconstruye los alias del subárbol cuando renombras o mueves un nivel.
:::

:::note
- Usa **Administración → Enlace & Redirección** para gestionar las entradas de redirección y las redirecciones 404.
- El registro de referentes de motores de búsqueda es un interruptor de configuración independiente. Los agentes de usuario de bots no inician sesiones.
:::

:::tip
Prueba un cambio de reescritura en una URL antes de reconstruir todos los alias.
:::

## Véase también {/* #see-also */}

- [Registro SEO](../modules/02-seolog.md)
- [Crear un artículo](../../editor/articles/01-create-article.md)
- [Árbol de estructura](../../editor/structure/01-structure-tree.md)
- [Panel de administración](../admin-panel/01-admin-panel.md)
