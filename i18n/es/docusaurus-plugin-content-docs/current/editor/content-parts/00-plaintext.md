---
title: "Texto plano"
description: "Introduce texto sin formato y renderízalo con formato de texto plano, Markdown o Textile."
sidebar_position: 0
---

# Texto plano

Usa la parte de contenido **Texto simple** para añadir un bloque de texto sin un editor de texto enriquecido. Escribes texto plano y phpwcms lo convierte a HTML con formato según la opción **Formato** cuando se muestra la página.

![El formulario de la parte de contenido Plain text con la opción Format y el área de texto](/img/manual/es/plaintext/01-editor.webp)

## Añadir esta parte de contenido {/* #add-this-content-part */}

1. Abre **Artículos** en el menú principal y elige **Centro de artículos**.
2. Despliega el nivel y haz clic en el botón de lápiz de la fila del artículo.
3. Elige el tipo de contenido en la lista desplegable y haz clic en **Añadir nueva parte de contenido**.
4. Rellena el formulario y haz clic en **Guardar & cerrar**.

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Template | Selecciona una plantilla de parte de contenido de la lista, o déjala vacía para usar la predeterminada. |
| Format | Selecciona cómo se convierte el texto para la salida: **Texto simple**, **MarkDown** o **Textile**. |
| Plain text | Introduce el texto. El editor usa una entrada de estilo código cuyo resaltado sigue el formato seleccionado. |

## Ejemplos de formato {/* #formatting-examples */}

Con **Texto simple** como formato, un salto de línea simple se convierte en un salto de línea en la página, y una línea en blanco inicia un párrafo nuevo. El HTML se escapa y no se interpreta. Se reconoce BBCode básico: `[b]`, `[i]`, `[u]`, `[s]`, `[strong]`, `[em]`, `[p]`, `[br]` y `[nowrap]`.

```text
This is the first paragraph.

This is the second paragraph with [b]bold text[/b].
```

Con **MarkDown**, usas la sintaxis de Markdown como encabezados, listas y énfasis. Con **Textile**, usas la sintaxis de Textile.

## Notas {/* #notes */}

:::note
Tu texto se almacena exactamente como lo escribiste. No se eliminan los espacios en blanco iniciales ni finales.
:::

:::note
La plantilla muestra el título y el subtítulo de la parte de contenido encima del texto cuando están rellenos. No puedes definirlos desde el área de texto.
:::

:::note
Si un formato no está disponible o el valor almacenado no es válido, la salida vuelve a **Texto simple**.
:::

:::tip
El resaltado del editor sigue el formato seleccionado, así que puedes detectar errores de sintaxis mientras escribes.
:::

## Véase también {/* #see-also */}

- [WYSIWYG HTML](03-wysiwyg-html.md) para texto con formato con encabezados y estilos en línea
- [Texto con imagen](01-text-with-image.md) para texto mezclado con una imagen
- [Código](04-code.md) para código fuente que debe mostrarse exactamente como se escribió
- [Formato de texto](../../integrator/text-formatting/01-text-formatting.md)
