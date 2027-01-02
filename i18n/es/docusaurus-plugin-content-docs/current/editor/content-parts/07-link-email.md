---
title: "Enlace y correo"
description: "Genera un enlace directo o una dirección mailto como un único ancla."
sidebar_position: 7
---

# Enlace y correo

Usa la parte de contenido **Enlace y correo electrónico** para generar un enlace en la página. El enlace puede ser una URL externa o una dirección de correo, y el texto del enlace y el destino del enlace son el mismo valor, así que una URL externa se muestra como su propia dirección.

![El formulario de la parte de contenido Link & email con los campos Direct link y Target](/img/manual/es/link-email/01-editor.webp)

## Añadir esta parte de contenido {/* #add-this-content-part */}

1. Abre **Artículos** en el menú principal y elige **Centro de artículos**.
2. Despliega el nivel y haz clic en el botón de lápiz de la fila del artículo.
3. Elige el tipo de contenido en la lista desplegable y haz clic en **Añadir nueva parte de contenido**.
4. Rellena el formulario y haz clic en **Guardar & cerrar**.

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Template | Selecciona una plantilla de parte de contenido de la lista, o déjala vacía para usar la predeterminada. Esta parte de contenido usa un marcado de salida fijo, así que la selección no cambia el resultado. |
| Direct link | Introduce la URL o la dirección de correo `mailto:`. |
| Target | Elige dónde se abre el enlace: en una ventana nueva, en el marco padre, en la misma ventana sin marcos o en el mismo marco o ventana. Déjalo vacío para el valor predeterminado. |

## Ejemplos {/* #examples */}

Introduce una dirección de correo con el prefijo `mailto:`:

```text
mailto:name@example.com
```

La página muestra la dirección sin el prefijo y el enlace abre un programa de correo.

Introduce una URL externa:

```text
https://www.phpwcms.org/
```

La dirección completa se muestra como texto del enlace.

## Notas {/* #notes */}

:::note
Para una dirección de correo, introduce `mailto:` seguido de la dirección. La página muestra la dirección sin el prefijo `mailto:`.
:::

:::note
Para una URL externa, la dirección sirve también como texto visible del enlace.
:::

:::note
El atributo target solo se añade cuando seleccionas un destino.
:::

:::note
La salida se envuelve con los valores predeterminados del layout de tu plantilla, así que el enlace aparece en su propio bloque.
:::

:::note
La selección **Plantilla** no tiene efecto en esta parte de contenido porque su marcado es fijo.
:::

:::tip
El enlace se almacena tal como lo introduces. Comprueba el resultado en la página después de guardar.
:::

## Véase también {/* #see-also */}

- [Lista de enlaces](08-linklist.md) para varios enlaces
- [Artículo teaser/enlace](17-teaser-link-article.md) para un teaser que enlaza a un artículo
- [Editar y publicar un artículo](../articles/02-edit-and-publish.md)
