---
title: Alias de parte de contenido
description: Muestra otra parte de contenido en esta página sin duplicar su contenido.
sidebar_position: 29
---

# Alias de parte de contenido

Usa la parte de contenido **Alias de parte de contenido** para mostrar una parte de contenido existente en otro artículo. Usa el mismo contenido, así que los cambios en la parte de contenido original aparecen en todos los lugares donde se usa el alias.

![Ajustes de Contentpart alias en el editor de artículos](/img/manual/es/contentpart-alias/01-editor.webp)

## Añadir esta parte de contenido {/* #add-this-content-part */}

1. Abre **Artículos** en el menú principal y elige **Centro de artículos**.
2. Despliega el nivel y haz clic en el botón de lápiz de la fila del artículo.
3. Elige el tipo de contenido en la lista desplegable y haz clic en **Añadir nueva parte de contenido**.
4. Rellena el formulario y haz clic en **Guardar & cerrar**.

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Alias ID | Número de la parte de contenido que se muestra. Introduce el número o usa el botón de sitemap para seleccionar la parte de contenido. |
| Display (block) setting of contentpart alias | Marcado: la parte de contenido original conserva su propia área de visualización. Desmarcado: se aplica el área de visualización de esta parte de contenido alias. |
| Spaces of contentpart alias | Marcado: la parte de contenido original conserva su propio espaciado. Desmarcado: se aplica el espaciado de esta parte de contenido alias. |
| Titles of contentpart alias | Marcado: la parte de contenido original conserva su propio título y subtítulo. Desmarcado: se aplican el título y el subtítulo de esta parte de contenido alias. |
| Top link setting of contentpart alias | Marcado: la parte de contenido original conserva su propio ajuste de enlace superior. Desmarcado: se aplica el ajuste de enlace superior de esta parte de contenido alias. |
| Visibility of contentpart alias | Marcado: la parte de contenido original debe ser visible. Si está oculta, esta parte de contenido alias no muestra nada. |

### Casillas de transferencia {/* #take-over-checkboxes */}

Cada casilla de transferencia usa la misma regla:

- Marcada: la parte de contenido original conserva su propio valor.
- Desmarcada: se aplica el valor de esta parte de contenido alias.

Para **Visibilidad del alias de parte de contenido**, marcada añade una comprobación: la parte de contenido original debe ser visible, o el alias no muestra nada.

## Notas {/* #notes */}

:::note
La parte de contenido alias no crea contenido propio. Edita la parte de contenido original para cambiar su texto o sus ajustes.
:::

:::note
Cuando el alias tiene un destino válido, un botón de edición junto a **ID de alias** abre la parte de contenido original.
:::

:::note
El tipo de la parte de contenido original se muestra junto al botón de edición.
:::

:::note
El alias usa el layout y los ajustes de la parte de contenido original, excepto los valores de transferencia desmarcados.
:::

:::note
El Alias ID selecciona una parte de contenido, no un artículo completo. Usa Teaser/link article para mostrar un artículo.
:::

:::note
Eliminar o cambiar un alias no cambia la parte de contenido original.
:::

:::warning
Un destino ausente, eliminado o en la papelera no muestra nada. Un ID guardado que ya no existe se vacía cuando guardas el alias.
:::

:::warning
No apuntes un alias a otro alias. Una cadena de alias no muestra contenido.
:::

:::warning
Si la parte de contenido original es una parte de módulo y el módulo no está instalado, el formulario muestra un aviso.
:::

## Véase también {/* #see-also */}

- [Artículo teaser/enlace](17-teaser-link-article.md)
- [Editar y publicar un artículo](../articles/02-edit-and-publish.md)
- [Partes de contenido](index.md)
