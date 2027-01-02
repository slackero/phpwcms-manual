---
title: "Lista"
description: "Convierte una entrada por línea en una lista de viñetas simple sin enlaces controlada por plantilla."
sidebar_position: 5
---

# Lista

Usa la parte de contenido **Lista punteada** para añadir una lista de viñetas plana. Introduces una entrada por línea y phpwcms renderiza cada línea como un elemento de lista mediante la plantilla elegida; la lista no tiene niveles de anidamiento ni enlaces.

![El formulario de la parte de contenido List con el área de texto List](/img/manual/es/list/01-editor.webp)

## Añadir esta parte de contenido {/* #add-this-content-part */}

1. Abre **Artículos** en el menú principal y elige **Centro de artículos**.
2. Despliega el nivel y haz clic en el botón de lápiz de la fila del artículo.
3. Elige el tipo de contenido en la lista desplegable y haz clic en **Añadir nueva parte de contenido**.
4. Rellena el formulario y haz clic en **Guardar & cerrar**.

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Template | Selecciona una plantilla de parte de contenido de la lista, o déjala vacía para usar la predeterminada. |
| List (table) | Introduce una entrada de lista por línea. |

## Ejemplo {/* #example */}

Introduce una entrada por línea en el campo **Lista punteada**:

```text
First entry
Second entry
Third entry
```

Cada línea se convierte en un elemento de viñeta.

## Notas {/* #notes */}

:::note
Las líneas vacías se ignoran y cada línea se recorta antes de mostrarse. Una línea que contiene solo espacios se trata como vacía y se ignora.
:::

:::note
Las entradas se almacenan y muestran como texto escapado para HTML. El marcado HTML y las etiquetas de reemplazo de una entrada se muestran literalmente, no se procesan.
:::

:::note
La plantilla controla el envoltorio de la lista y el marcado de cada elemento. Las plantillas incluidas envuelven las entradas en una lista desordenada.
:::

:::note
El backend etiqueta tanto esta parte de contenido como **Lista** como **Lista punteada**. Comprueba los campos del formulario para distinguirlas.
:::

:::note
El título y el subtítulo de la parte de contenido aparecen encima de la lista cuando la plantilla los muestra.
:::

:::note
El orden de las líneas del campo es el orden de los elementos de la lista.
:::

:::warning
Sin entradas, el bloque de lista no se genera en absoluto.
:::

:::tip
Comprueba la lista en la página después de guardar, porque la plantilla controla el marcado final.
:::

## Véase también {/* #see-also */}

- [Lista (lista HTML)](06-list-ul.md) para listas anidadas, listas numeradas o listas de definición
- [Lista de enlaces](08-linklist.md) para una lista de enlaces
- [Texto plano](00-plaintext.md)
