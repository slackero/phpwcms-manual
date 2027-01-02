---
title: Consejos para editores
description: "Recetas prácticas para la edición diaria: enlaces profundos a partes de contenido, paginación, imágenes y archivos del centro de archivos, formularios, búsqueda y contenido multilingüe."
sidebar_position: 1
---

# Consejos para editores

Recetas pequeñas que aceleran el trabajo de contenido diario: enlazar directamente a un párrafo, dividir artículos largos en páginas, usar imágenes del centro de archivos sin reescribir URL y evitar los problemas habituales con formularios, búsqueda e idiomas.

## Saltar a una parte de contenido {/* #jump-to-a-content-part */}

Cada parte de contenido puede llevar un ancla. Los enlaces a un párrafo específico funcionan entonces también desde otras páginas.

1. Abre el artículo y edita la parte de contenido.
2. Marca **Ancla** en los ajustes de la parte de contenido y guarda.
3. La parte de contenido renderiza ahora un elemento de ancla con el id `cpid<ID>`, por ejemplo `cpid123`. La lista de partes de contenido muestra el destino de ancla correspondiente en su información sobre herramientas.

Enlaza a ella con el alias de la página seguido del ancla:

```text
about.html#cpid123
blog/my-post.html#cpid42
```

:::tip
Los nombres de ancla están en minúsculas (`cpid123`, no `CPID123`). Pasa el ratón sobre el enlace de ancla para comprobar el ID exacto.
:::

## Paginar partes de contenido {/* #paginate-content-parts */}

Los artículos largos pueden dividir sus partes de contenido entre páginas.

1. Abre los ajustes del artículo y marca **Paginar partes de contenido**.
2. Añade las etiquetas de paginación a tu plantilla de resumen de artículo (la alternativa del conjunto de plantillas activo, una plantilla de resumen personalizada o una variante de paginación). Una versión mínima:

```html
[CP_PAGINATE]<nav class="pagination">
  [CP_PAGINATE_PREV]<a href="{CP_PAGINATE_PREV}" class="prev">Previous</a>[/CP_PAGINATE_PREV]
  <ul>{CP_PAGINATE}</ul>
  [CP_PAGINATE_NEXT]<a href="{CP_PAGINATE_NEXT}" class="next">Next</a>[/CP_PAGINATE_NEXT]
</nav>[/CP_PAGINATE]
```

La sección exterior `[CP_PAGINATE]…[/CP_PAGINATE]` elimina toda la navegación cuando el artículo no está paginado.

La lista completa de etiquetas, incluido el menú de títulos `[CP_PAGINATE_MENU]`, está en [Paginación de partes de contenido](../integrator/replacement-tags/06-cp-paginate.md).

## Agrupar partes de contenido como pestañas {/* #group-content-parts-as-tabs */}

La [parte de contenido Tabs](../editor/content-parts/35-tabs.md) renderiza varias partes de contenido como un bloque de pestañas. Los conjuntos de plantillas incluyen variantes correspondientes:

- `bootstrap-5:pills.tmpl` en los conjuntos Bootstrap
- `accordion.tmpl` en Tailwind, UIkit, Bulma, Pico, Plain y Legacy

Selecciona la variante en el campo de plantilla de la parte de contenido. Para las FAQ existe la misma opción con `cards.tmpl` y `accordion.tmpl`.

## Colocar imágenes y archivos del centro de archivos en texto {/* #place-file-center-images-and-files-in-text */}

Las imágenes y descargas del centro de archivos se pueden incrustar en campos de texto y plantillas de partes de contenido por ID. Sin escribir URL, y reemplazar el archivo en el centro de archivos mantiene funcionando el enlace.

```text
[img=123]
[img=123]Product photo[/img]
[download=45/]
[download=45]Price list (PDF)[/download]
```

El ID es el ID de archivo mostrado en el centro de archivos. El texto entre las etiquetas se convierte en el título o la etiqueta del enlace. Las etiquetas antiguas `[imgx …]` no forman parte de phpwcms 2.x.

## Redimensionar cualquier imagen del centro de archivos por URL {/* #resize-any-file-center-image-by-url */}

El servicio de imágenes `img/cmsimage.php` renderiza bajo demanda una versión redimensionada, recortada o en escala de grises de cualquier imagen pública del centro de archivos:

```text
/img/cmsimage.php/100x100x1x90/123.jpg
/img/cmsimage.php/640x480x0/123.png
/img/cmsimage.php/120x120x1x85xGS/123.jpg
```

Los segmentos son ancho x alto x recorte x calidad, más el `GS` opcional para escala de grises. Solo se sirven archivos publicados para el público. Con URL amigables la ruta también se puede escribir como `/im/100x100x1x90/123.jpg`.

:::note
Los administradores pueden limitar los tamaños permitidos con `cmsimage_settings`. Si un tamaño de imagen no devuelve imagen, pregunta qué tamaños están permitidos. Consulta [Consejos para administradores](administrator-tips.md#image-maintenance).
:::

## Crear una página de inicio real {/* #create-a-real-start-page */}

La página de inicio es el nivel **Home** del árbol de estructura. Su alias, plantilla y artículos se editan allí.

- Coloca el artículo de inicio en el nivel Home, o deja que Home redirija a otro nivel.
- No edites `include/config/conf.indexpage.inc.php`. Refleja los ajustes de la página de inicio y el backend lo reescribe en cada guardado.
- Un nivel puede redirigir a otro nivel en sus ajustes; la redirección se aplica a cada visitante.

## La búsqueda no devuelve nada {/* #search-returns-nothing */}

La [parte de contenido Search](../editor/content-parts/20-search.md) solo busca en los niveles seleccionados como **Start level**.

- No seleccionar ningún nivel inicial significa ningún resultado.
- En un sitio multilingüe, da a cada árbol de idioma su propia página de búsqueda y selecciona la raíz de ese árbol como nivel inicial.
- Buscar desde una página que no contiene una parte de contenido Search falla; enlaza el formulario de búsqueda a la página que lo aloja.

## Formularios que redirigen y correos con un asunto útil {/* #forms-that-redirect-and-mails-with-a-useful-subject */}

La [parte de contenido Form](../editor/content-parts/25-form.md) maneja los casos comunes sin código:

- **En caso de éxito** y **En caso de error** pueden mostrar un texto, HTML o redirigir a una URL.
- La protección contra spam es un tipo de campo: **Código de captcha**, **Imagen de captcha**, **Protección contra spam matemático** o reCAPTCHA. Usa un campo de protección por formulario.
- El seguimiento de formularios registra remitente, hora y duración para comprobaciones anti-bot; desactívalo por formulario cuando no lo uses.

Para un asunto de correo construido a partir del título de la página, añade un campo oculto cuyo valor sea `[%GLOBAL_FORM_SUBJECT%]` y activa el script de ejemplo incluido `email_subject.php` descrito en [Recetas de scripts de frontend](frontend-scripts.md).

## Contenido multilingüe {/* #multilingual-content */}

- Da a cada idioma su propio árbol de estructura o usa el campo de idioma en niveles y artículos, y después vincula las traducciones en la pestaña de idioma. Consulta [Idiomas](../editor/languages/01-languages.md).
- Los textos de plantilla cambian con bloques `[LANG:de]…[/LANG:de]`. Las etiquetas repetidas como los textos de botón se convierten en tokens `@@Edit@@` y se traducen en **Diseño → Traducciones de plantillas**.
- Los visitantes eligen el idioma del frontend con `?lang=de` en cualquier URL o mediante un menú de cambio de idioma.

## Lo que has aprendido {/* #what-you-learned */}

- Cómo las anclas crean enlaces profundos a partes de contenido.
- Cómo paginar un artículo y elegir variantes de plantilla para pestañas y FAQ.
- Cómo referenciar imágenes y archivos del centro de archivos por ID y redimensionarlas por URL.
- Dónde residen los ajustes de página de inicio y búsqueda y cómo se manejan formularios e idiomas.

## Pasos siguientes {/* #next-steps */}

- [Consejos para administradores](administrator-tips.md)
- [Consejos para integradores](integrator-tips.md)
- [Partes de contenido](../editor/content-parts/index.md)
