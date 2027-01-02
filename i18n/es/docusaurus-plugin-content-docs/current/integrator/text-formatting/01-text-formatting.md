---
title: Formato de texto
description: Formatea texto con texto plano, MarkDown, Textile, BBCode, modos de renderizado de campos personalizados, bloques de idioma y tokens de traducción.
sidebar_position: 1
---

# Formato de texto

phpwcms formatea texto con reglas de texto plano, MarkDown o Textile. El texto plano admite etiquetas BBCode básicas. Los campos personalizados eligen su propio modo de renderizado, y el análisis de idioma maneja texto multilingüe.

![Editor de la parte de contenido de texto plano en el backend de phpwcms](/img/manual/es/text-formatting/01-plaintext-editor.webp)

## Parte de contenido de texto plano {/* #plain-text-content-part */}

1. Añade una parte de contenido **Texto simple** a un artículo.
2. Selecciona una plantilla de parte de contenido, o déjala vacía para usar la predeterminada del conjunto.
3. Selecciona una de las opciones de formato: **Texto simple**, **MarkDown** o **Textile**.
4. Introduce el texto en el editor.
5. Guarda la parte de contenido.

El modo de sintaxis del editor sigue el formato seleccionado: texto plano, Markdown o Textile.

| Formato | Resultado |
| --- | --- |
| **Texto simple** | Escapa HTML, convierte los saltos de línea simples en `<br />`, crea párrafos a partir de líneas en blanco y renderiza BBCode básico |
| **MarkDown** | Convierte marcado Markdown en HTML |
| **Textile** | Convierte marcado Textile en HTML |

La parte de contenido anidada **Lista punteada** (CP 100) también formatea sus entradas como texto plano. La parte de contenido plana **Lista punteada** controlada por plantilla (CP 4, también etiquetada List) aplica su plantilla seleccionada y solo escapa sus entradas para HTML; no renderiza BBCode.

## BBCode básico en texto plano {/* #basic-bbcode-in-plain-text */}

Las entradas de texto plano y **Lista punteada** anidada (CP 100) renderizan estas etiquetas BBCode:

| Etiqueta | Resultado |
| --- | --- |
| `[b]…[/b]` | Texto en negrita |
| `[strong]…[/strong]` | Texto fuerte |
| `[i]…[/i]` | Texto en cursiva |
| `[em]…[/em]` | Énfasis |
| `[u]…[/u]` | Texto subrayado |
| `[s]…[/s]` | Texto tachado |
| `[p]…[/p]` | Párrafo |
| `[br]` | Salto de línea |
| `[nowrap]` | Evita el ajuste de línea |

Ejemplo:

```text
This is [b]bold[/b] and this is [i]italic[/i].

A second paragraph with a [u]link[/u].
```

Las etiquetas BBCode funcionan sin MarkDown ni Textile. En modo MarkDown o Textile, el formateador seleccionado maneja la salida.

## Listas anidadas {/* #nested-lists */}

La parte de contenido **Lista punteada** crea una lista anidada a partir de texto plano. Selecciona el tipo de lista `<ul>`, `<ol>` o `<dl>` y después introduce una entrada por línea. Las virgulillas iniciales definen la profundidad de anidamiento.

```text
~ First level entry
~~ Second level entry
~~ Another second level entry
~ Second first level entry
```

| Tipo de lista | Resultado |
| --- | --- |
| **Unordered list** | `<ul>` con un `<li>` por línea |
| **Numbered list** | `<ol>` con un `<li>` por línea |
| **Definition list** | `<dl>` con una barra que separa término y descripción |

Las entradas aceptan las etiquetas BBCode básicas. En una lista de definición, escribe `Term|Description` en una línea.

## Parte de contenido WYSIWYG HTML {/* #wysiwyg-html-content-part */}

La parte de contenido **WYSIWYG HTML** edita texto enriquecido en el editor configurado y almacena el HTML resultante tal como se introduce. La plantilla seleccionada controla el marcado alrededor del texto y puede añadir campos personalizados. Los campos personalizados se definen en la configuración de la plantilla y se vinculan a una plantilla de parte de contenido.

## Modos de renderizado de campos personalizados {/* #custom-field-render-modes */}

Los campos personalizados de las partes de contenido WYSIWYG HTML, Tabs, Images `<div>`, Images special y Custom CP aceptan un modo de renderizado. El modo de renderizado decide cómo aparece el valor almacenado en el frontend.

| Modo de renderizado | Salida |
| --- | --- |
| `html` | Marcado almacenado tal como se escribió |
| `markdown` | Valor almacenado convertido desde Markdown |
| `plain` | Valor almacenado escapado como texto plano con saltos de línea convertidos |
| `wysiwyg` | Editado en un editor de texto enriquecido en el backend y generado tal como se almacenó |

WYSIWYG HTML, Images `<div>` e Images special admiten `html`, `markdown`, `plain` y `wysiwyg`. Tabs admite `html`, `markdown` y `plain`, sin `wysiwyg`. Custom CP admite `markdown`, `plain`, `html` y `wysiwyg`.

Una definición de campo define el modo de renderizado, por ejemplo en un campo textarea. Los campos sin un modo de renderizado generan su valor escapado para HTML con los saltos de línea convertidos. Los campos de opción y selección imprimen el valor/clave seleccionado y rellenan los bloques condicionales específicos de la opción.

| Tipo de campo | Comportamiento |
| --- | --- |
| Boolean | Alterna el bloque condicional |
| Integer, float | Imprime el número |
| Textarea | Usa el modo de renderizado |
| Option, select | Imprime el valor/clave seleccionado y rellena el bloque de la opción seleccionada |

## Campos de texto de Custom CP {/* #custom-cp-text-fields */}

La parte de contenido **Custom CP** genera valores de campo mediante un archivo de plantilla. Los campos textarea respetan los modos de renderizado `markdown`, `plain`, `html` y `wysiwyg`. Otros tipos de campo generan su valor sanitizado:

| Tipo de campo | Salida |
| --- | --- |
| Text | Texto escapado para HTML |
| Color, date, URL | Texto escapado para HTML |
| WYSIWYG o textarea HTML | Marcado tal como se almacenó |
| File, image | Enlace de descarga o URL de imagen en caché |

Usa un campo textarea con un modo de renderizado cuando los editores deban escribir texto con formato dentro de una parte de contenido estructurada.

## Análisis de idioma del backend {/* #backend-language-parsing */}

El ajuste `be_lang_parse` en **Sistema** → **Configuración**, grupo **Idioma y codificación**, selecciona cómo se analizan los bloques de idioma del backend:

| Valor | Significado |
| --- | --- |
| `false` | El análisis de bloques de idioma del backend está desactivado; este es el valor predeterminado |
| `BBCode` | Análisis de bloques de idioma del backend con marcado de idioma estilo BBCode |
| `BraceCode` | Análisis de bloques de idioma del backend con marcado de idioma estilo llaves |

En el código actual de phpwcms 2.x, el ajuste se almacena y se muestra en **Configuración**, pero ningún renderizador de texto del backend lo lee; el valor predeterminado `false` mantiene desactivado el análisis de bloques de idioma del backend. Déjalo en `false` salvo que ejecutes código que lea el ajuste.

## Véase también {/* #see-also */}

- [Parte de contenido de texto plano](../../editor/content-parts/00-plaintext.md)
- [Parte de contenido WYSIWYG HTML](../../editor/content-parts/03-wysiwyg-html.md)
- [Parte de contenido List](../../editor/content-parts/05-list.md)
- [Funciones y etiquetas varias](../replacement-tags/11-functions-misc.md)
