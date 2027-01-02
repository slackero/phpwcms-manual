---
title: Idiomas
description: Define el idioma de niveles de estructura y artículos, escribe contenido multilingüe y traduce texto con bloques de idioma y tokens de traducción.
sidebar_position: 1
---

# Idiomas

Un sitio web de phpwcms puede servir contenido en varios idiomas. Asignas un idioma a niveles de estructura y artículos, escribes contenido específico de cada idioma con bloques de idioma y traduces texto repetido con tokens de traducción.

![Ajuste de idioma en el formulario de nivel de estructura](/img/manual/es/languages/01-language-setting.webp)

## Idioma de niveles de estructura y artículos {/* #language-of-structure-levels-and-articles */}

1. Abre un nivel de estructura o un artículo para editarlo.
2. Localiza el campo **Idioma**. Aparece cuando el sitio habilita más de un idioma.
3. Selecciona el idioma del nivel o del artículo.
4. Vincula la entrada con su equivalente en el idioma predeterminado mediante el selector: elige un nivel o un artículo del idioma predeterminado.
5. En un artículo, las traducciones hermanas de la entrada vinculada se enumeran como enlaces debajo del campo.

La página de índice está siempre en el idioma predeterminado y no tiene ajuste de idioma.

## Idioma del frontend {/* #frontend-language */}

El idioma activo del frontend se determina en este orden:

1. El parámetro de URL `?lang=xx` cambia al visitante a ese idioma y almacena la elección en la sesión y en una cookie.
2. El idioma del nivel de estructura, cuando el manejo de idioma del contenido está habilitado.
3. La elección almacenada en la sesión.
4. La elección almacenada en la cookie.
5. El idioma que envía el navegador en su cabecera `Accept-Language`.
6. El idioma predeterminado del sitio.

Un idioma que no está en la lista de idiomas permitidos vuelve al idioma predeterminado. La forma de dos letras coincide con una forma completa: por ejemplo, `en-gb` coincide con `en`.

## Redirigir visitantes a su idioma {/* #redirect-visitors-to-their-language */}

Dos scripts init incluidos redirigen a los visitantes a una página de inicio de idioma: `lang.init.php` para un dominio con un nivel por idioma (`/de/`, `/en/`), y `lang_redirect.php` cuando asignas dominios o quieres URL de inicio explícitas. Ambos son scripts init en `template/inc_script/frontend_init/disabled/`; mueve el que necesites un nivel hacia arriba para activarlo. Consulta [Recetas de scripts de frontend](../../tips/frontend-scripts.md) para los conceptos básicos de activación.

### Un dominio, un nivel por idioma {/* #one-domain-one-level-per-language */}

Usa `lang.init.php` cuando cada idioma es un nivel de estructura de nivel superior:

```
[-] Webroot (ID 0)
 |--- DE (level 1, structure ID 1, alias de)
 |--- EN (level 1, structure ID 2, alias en)
```

1. Crea un nivel de nivel superior por idioma y define su alias, por ejemplo `de` y `en`.
2. Copia `template/inc_script/frontend_init/disabled/lang.init.php` en `template/inc_script/frontend_init/lang.init.php`.
3. Edita el mapa `$phpwcms['id_lang']` del script para que cada ID de estructura apunte a su idioma:

   ```php
   $phpwcms['id_lang'] = [
       1 => 'de',
       2 => 'en',
   ];
   ```

4. Recarga la raíz del sitio.

Cuando un visitante abre la raíz o cualquier página fuera de los niveles de idioma, el script lee la cabecera `Accept-Language` del navegador, toma las dos primeras letras y redirige con HTTP 301 al nivel de idioma coincidente. Un visitante con `de-DE` va al nivel 1, `en-US` al nivel 2. Un idioma desconocido o ausente vuelve al idioma predeterminado del sitio.

La redirección usa el alias del nivel y la forma de reescritura definida por la configuración: con `rewrite_ext = '/'` el visitante aterriza en `/de/` o `/en/`; con el valor predeterminado `.html` en `/de.html` o `/en.html`; sin reescritura de URL en `index.php?de`. Un nivel sin alias se alcanza mediante `id=<structure ID>`.

En un nivel de idioma, el script también define el idioma del documento y el idioma predeterminado al idioma del nivel y cambia la raíz de navegación a ese nivel. Otros niveles conservan el idioma predeterminado del sitio.

:::note
La solicitud de la raíz siempre redirige; la raíz del sitio no renderiza su propio contenido mientras `lang.init.php` está activo. Enlaza la raíz del sitio con los niveles de idioma y deja que el script elija la entrada.
:::

:::tip
Activa solo una redirección por idioma del navegador a la vez. `lang.init.php` y la detección de navegador en `lang_redirect.php` actúan ambos sobre la solicitud de la raíz y ambos se cargan en orden alfabético.
:::

### Redirección por dominio con URL de inicio explícitas {/* #per-domain-redirect-with-explicit-home-urls */}

Usa `lang_redirect.php` cuando cada idioma tiene su propio dominio, o cuando las páginas de inicio de idioma necesitan URL completas que el alias del nivel no puede expresar:

1. Copia `template/inc_script/frontend_init/disabled/lang_redirect.php` en `template/inc_script/frontend_init/lang_redirect.php`.
2. Edita `$_DOMAIN_REDIRECT` al inicio del script. Cada entrada asigna un nombre de host al ID de estructura de primer nivel, su idioma y la URL de inicio completa:

   ```php
   $_DOMAIN_REDIRECT = [
       'example.com'   => ['ID' => 2, 'LANG' => 'EN', 'HOME_URL' => 'https://www.example.com/en/'],
       'example.de'    => ['ID' => 1, 'LANG' => 'DE', 'HOME_URL' => 'https://www.example.de/de/'],
   ];
   ```

3. Deja `$_DOMAIN_DETECT_BROWSER_LANG = true` para redirigir las solicitudes de la raíz por idioma del navegador. Con `false`, el script deja intactas las solicitudes de la raíz.
4. Recarga los sitios.

El script envía redirecciones HTTP 301:

- Un visitante en un nivel de idioma cuyo host no coincide con la entrada del nivel se redirige al `HOME_URL` de esa entrada.
- Un visitante en un nivel de idioma cuyo ID de estructura no está en `$_DOMAIN_REDIRECT` se redirige al `HOME_URL` de la primera entrada, que actúa como predeterminada.
- En la raíz, con la detección de navegador activada, el visitante se redirige al `HOME_URL` cuyo `LANG` coincide con el idioma del navegador; un idioma desconocido usa la primera entrada. Con la detección desactivada, la raíz se renderiza normalmente.

Los valores `HOME_URL` son libres: apúntalos a `/de/`, `/en/`, un subdominio o un dominio separado. El script solo redirige. Para definir también el idioma del sitio desde el árbol de estructura, combínalo con `lang.init.php` (con `$_DOMAIN_DETECT_BROWSER_LANG = false` para que solo un script decida la redirección de la raíz).

### Dominios diferentes por idioma {/* #different-domains-per-language */}

`domaincheck.php` es la variante mínima: comprueba el host del nivel de primer nivel actual contra un dominio codificado de forma fija y redirige a ese dominio conservando la ruta de la página actual mediante `rel_url()`. Cópialo en `template/inc_script/frontend_init/domaincheck.php` y adapta los nombres de host y los ID de nivel. No realiza detección del idioma del navegador.

## Bloques de idioma {/* #language-blocks */}

Escribe texto para un idioma específico dentro de un bloque de idioma:

```
[LANG:de]Deutscher Text[/LANG:de]
[LANG:en]English text[/LANG:en]
```

La sintaxis heredada funciona de la misma forma:

```
[de]Deutscher Text[/de]
[en]English text[/en]
```

La etiqueta de cierre repite el código de idioma, así que `[LANG:de]…[/LANG:de]` se cierra con `[/LANG:de]` y `[de]…[/de]` se cierra con `[/de]`. Las etiquetas no distinguen mayúsculas de minúsculas. El bloque de idioma conserva su contenido cuando el idioma del bloque coincide con el idioma activo del frontend y lo elimina en caso contrario. Un bloque para `en` también permanece visible cuando el idioma activo es `en-gb`. Los bloques de idioma funcionan en el contenido de la página y en el título de la página, y solo para idiomas de la lista de idiomas permitidos.

## Tokens de traducción {/* #translation-tokens */}

Escribe `@@custom_text@@` alrededor de un texto que quieras traducir por idioma del frontend. Cuando la traducción está habilitada, phpwcms sustituye el token por la traducción del idioma activo del frontend. El texto del token se recorta antes de usarlo.

Las traducciones se almacenan por idioma del frontend y se editan en **Diseño** → **Traducciones de plantillas**. El primer renderizado de un token nuevo crea una entrada para el idioma activo con el texto del token como traducción predeterminada. En la lista:

- La lista muestra las columnas **Token / Texto por defecto** y **Traducción**.
- Usa **Filtro** para mostrar token **Todos**, entradas **Traducción faltante** o **Traducido**.
- Introduce una traducción y guárdala, o haz clic en **Añadir token** para crear una entrada de token a mano.
- Elimina un token con su acción de eliminación.

Los límites protegen los archivos de idioma generados:

- Un token más largo que la longitud máxima de token configurada se renderiza como texto plano y no se escribe en el archivo de idioma. El máximo predeterminado es 1024 caracteres.
- Un token que contiene caracteres de control se renderiza como texto plano y no se escribe en el archivo de idioma.
- Un archivo de idioma que crece por encima del tamaño máximo de archivo configurado deja de recibir entradas nuevas. Las traducciones existentes siguen renderizándose y los tokens nuevos se renderizan como su texto plano. El máximo predeterminado es 1 MiB.
- Ambos límites se pueden definir como ilimitados en la configuración.

:::warning
Un token de traducción es solo texto plano. No coloques código, HTML ni datos binarios en el texto de un token.
:::

:::note
El análisis de bloques de idioma y de tokens de traducción está habilitado de forma predeterminada. Un administrador puede desactivarlos en **Sistema** → **Configuración**.
:::

:::note
Las etiquetas de bloque de idioma y los tokens de traducción se procesan tarde en la renderización de la página, después de renderizar las partes de contenido.
:::

:::note
Cuando el manejo de idioma del contenido está habilitado, phpwcms usa el idioma del nivel de estructura o del artículo para resolver el contenido.
:::

## Pasos siguientes {/* #next-steps */}

- Define el idioma de un nivel: [Acciones de nivel](../structure/02-level-actions.md).
- Define el idioma de un artículo: [Crear un artículo](../articles/01-create-article.md).
- Traduce metadatos de archivos: [Subir archivos](../files-images/02-upload-files.md).
- Explora los tipos de parte de contenido: [Partes de contenido](../content-parts/index.md).
