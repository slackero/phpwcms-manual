---
title: Layout de página
description: Crea y edita layouts de página que controlan cómo se ensamblan los bloques de cabecera, principal, izquierda, derecha y pie en el frontend.
sidebar_position: 2
---

# Layout de página

Un layout de página controla cómo ensambla el frontend los bloques de una página. Almacena el modo de renderizado, el estilo de columna y el ancho, color, fondo y clase de cada bloque.

![Lista de layouts de página en el backend de phpwcms](/img/manual/es/layout-templates/01-page-layout.webp)

## Abrir la lista de layouts de página {/* #open-the-page-layout-list */}

1. En el backend, abre **Diseño** → **Composición de página**.
2. La lista muestra los layouts de página existentes. Una instalación estándar incluye **Default Pagelayout (Default)**.
3. Haz clic en **Crear nueva composición de página** para añadir un layout, o en el nombre de un layout para editarlo.

## Crear un layout de página {/* #create-a-page-layout */}

1. Haz clic en **Crear nueva composición de página**.
2. Introduce un **Nombre de la composición**.
3. Selecciona el modo **Rendering**: **Tabla**, **CSS div** o **Personalizado**.
4. Selecciona el estilo de columna para el renderizado de tabla o div.
5. Selecciona el indicador predeterminado cuando este layout deba usarse para plantillas de layout sin layout de página. Solo un layout de página lleva el indicador predeterminado.
6. Define bloques personalizados en el campo **Personalizado** cuando necesites nombres de bloque más allá de los bloques predefinidos.
7. Rellena las dimensiones, colores, fondos y clases de los bloques que uses.
8. Haz clic en **Guardar composición de página**.

## Modos de renderizado {/* #rendering-modes */}

| Modo | Comportamiento |
| --- | --- |
| **Tabla** | Envuelve cabecera, izquierda, contenido, derecha y pie en una estructura de tabla clásica |
| **CSS div** | Envuelve los mismos bloques en una estructura de columnas basada en div |
| **Personalizado** | Usa los textos de bloque de la plantilla de layout tal como se escriben; la plantilla de layout controla el marcado |

Los modos de tabla y div añaden los campos clásicos de página: alineación, márgenes, fondo, colores de texto y enlace, estilo de columna y dimensiones de bloque. El modo Custom oculta esos campos.

## Bloques {/* #blocks */}

Todos los layouts de página ofrecen los bloques fijos header, main, left, right, footer, más espacio superior, espacio izquierdo, espacio derecho y espacio inferior para los modos de renderizado clásicos.

| Campo de bloque | Finalidad |
| --- | --- |
| **Ancho** / **Altura** | Dimensión del bloque en píxeles o porcentaje |
| **Color** | Color de fondo del bloque |
| **Fondo** | Imagen de fondo del bloque |
| **Class** | Clase CSS aplicada al envoltorio del bloque |
| **Encabezado** | Bloque de cabecera |
| **Pie** | Bloque de pie |
| **Principal** | Bloque de contenido principal |
| **Izquierda** / **Derecha** | Bloques laterales |
| **Espacio a la izquierda** / **Espacio a la derecha** | Bloques espaciadores en modos de renderizado clásicos |
| **Espacio superior** / **Espacio inferior** | Bloques espaciadores superior e inferior en modos de renderizado clásicos |

Los estilos de columna clásicos son **Composición de 3 columnas**, **Composición de 2 columnas (principal a la derecha, menú a la izquierda)**, **Composición de 2 columnas (principal a la izquierda, menú a la derecha)** y **Composición de una columna**.

## Bloques personalizados {/* #custom-blocks */}

Introduce nombres de bloque separados por comas en el campo **Personalizado** para crear bloques adicionales para partes de contenido.

- Los nombres de bloque se pasan a mayúsculas y los espacios se normalizan.
- Cada nombre está limitado a 20 caracteres.
- Los nombres reservados `CONTENT`, `LEFT`, `RIGHT`, `HEADER`, `FOOTER`, `CPSET` y `SYSTEM` se rechazan.

Una parte de contenido asignada a un bloque personalizado se renderiza en la etiqueta coincidente como `{SIDEBAR}`.

## Ajustes de título de página {/* #page-title-settings */}

| Campo | Finalidad |
| --- | --- |
| **Título de pág.** | Título base usado cuando ningún título de nivel o artículo lo sobrescribe |
| **Agregar al título** | Orden del título de página, nombre del nivel y nombre del artículo en el título compuesto |
| **Separador** | Separador entre las partes del título, predeterminado espacio, barra, espacio |

El título se compone automáticamente. No hay etiqueta de layout `{TITLE}`.

## Etiquetas de plantilla de layout en layouts de página {/* #layout-template-tags-in-page-layouts */}

Los textos de bloque de la plantilla de layout usan etiquetas de layout. Las principales son:

| Etiqueta | Contenido |
| --- | --- |
| `{HEADER}` | Partes de contenido asignadas al bloque de cabecera |
| `{LEFT}` | Partes de contenido asignadas al bloque izquierdo |
| `{CONTENT}` | Pila de artículos renderizada |
| `{RIGHT}` | Partes de contenido asignadas al bloque derecho |
| `{FOOTER}` | Partes de contenido asignadas al bloque de pie |
| `{<CUSTOMBLOCK>}` | Partes de contenido asignadas a un bloque personalizado |

Cada bloque también admite las secciones condicionales `[BLOCK]…[/BLOCK]` y `[BLOCK_ELSE]…[/BLOCK_ELSE]`.

Etiquetas como `{CONTENT_LEFT}` o `{CONTENT_TOP}` no existen. Usa en su lugar los nombres simples de bloque. La referencia completa de etiquetas está en la página [Etiquetas de layout](../layout-tags/01-layout-tags.md).

## Ejemplo de texto de bloque {/* #example-block-text */}

```html
<header class="site-header">{HEADER}</header>
<div class="row">
  <aside class="col-3">{LEFT}</aside>
  <main class="col-9">{CONTENT}</main>
  <aside class="col-3">{RIGHT}</aside>
</div>
<footer class="site-footer">{FOOTER}</footer>
```

## Asignar un layout de página {/* #assign-a-page-layout */}

1. Abre **Diseño** → **Plantillas**.
2. Edita la plantilla de layout que debe usar el layout de página.
3. Selecciona el layout de página en el campo **Composición**.
4. Guarda la plantilla.

Una plantilla de layout almacena un layout de página. Varias plantillas de layout pueden compartir el mismo layout de página.

## Véase también {/* #see-also */}

- [Sistema de plantillas](01-template-system.md)
- [Conjuntos de plantillas](03-template-sets.md)
- [Editor de plantillas](../template-editor/01-template-editor.md)
- [Etiquetas de layout](../layout-tags/01-layout-tags.md)
