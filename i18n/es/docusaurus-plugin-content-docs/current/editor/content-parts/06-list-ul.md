---
title: "Lista (lista HTML)"
description: "Crea listas ul, ol o dl anidadas a partir de marcadores de sangría con virgulillas en texto plano."
sidebar_position: 6
---

# Lista (lista HTML)

Usa la parte de contenido **Lista** para crear una lista anidada a partir de texto plano. Introduces una entrada por línea y las virgulillas iniciales marcan la profundidad de anidamiento; también eliges si la lista es desordenada, numerada o una lista de definición.

![El formulario de la parte de contenido List (HTML list) con las opciones de tipo de lista y el área de texto](/img/manual/es/list-ul/01-editor.webp)

## Añadir esta parte de contenido {/* #add-this-content-part */}

1. Abre **Artículos** en el menú principal y elige **Centro de artículos**.
2. Despliega el nivel y haz clic en el botón de lápiz de la fila del artículo.
3. Elige el tipo de contenido en la lista desplegable y haz clic en **Añadir nueva parte de contenido**.
4. Rellena el formulario y haz clic en **Guardar & cerrar**.

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| List type | Selecciona el elemento de salida: una lista desordenada, una lista numerada o una lista de definición. |
| List | Introduce una entrada por línea. Usa una virgulilla para el primer nivel, dos virgulillas para el segundo nivel, y así sucesivamente. Para una lista de definición, separa el término y la descripción con una barra vertical. |

## Ejemplo {/* #example */}

Introduce la lista en el campo **Lista punteada**:

```text
~ First level entry
~~ Second level entry
~~ Another second level entry
~ Another first level entry
```

Las dos virgulillas iniciales producen una sublista sangrada.

Para una lista de definición, escribe cada entrada como un término y una descripción:

```text
~ Term | Description of the term
~ Another term | Description of this term
```

## Notas {/* #notes */}

:::note
La primera línea empieza con una virgulilla. Cada virgulilla adicional añade un nivel de anidamiento.
:::

:::note
La ayuda del formulario dice: `~ = 1st level, ~~ = 2nd level, etc.`
:::

:::note
Si una línea no tiene virgulilla inicial, phpwcms añade una automáticamente.
:::

:::note
El campo **Lista punteada** acepta BBCode básico como `[b]`, `[i]`, `[u]`, `[s]`, `[strong]`, `[em]` y `[nowrap]`, y conserva los saltos de línea simples.
:::

:::note
Para una lista de definición, una línea sin barra vertical muestra solo el término.
:::

:::note
El marcado de salida es fijo y esta parte de contenido no tiene selección de plantilla.
:::

:::warning
Si no hay ninguna virgulilla en el texto, el contenido se muestra como texto plano escapado en lugar de una lista.
:::

## Véase también {/* #see-also */}

- [Lista](05-list.md) para una lista de viñetas plana con marcado de elemento definido por plantilla
- [Lista de enlaces](08-linklist.md) para una lista de enlaces
- [Texto plano](00-plaintext.md)
