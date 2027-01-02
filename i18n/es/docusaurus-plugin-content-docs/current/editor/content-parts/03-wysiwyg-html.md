---
title: "WYSIWYG HTML"
description: "Edita texto enriquecido con formato usando el editor WYSIWYG configurado y campos personalizados opcionales."
sidebar_position: 3
---

# WYSIWYG HTML

Usa la parte de contenido **WYSIWYG HTML** para añadir texto con formato usando el editor de texto enriquecido configurado para tu cuenta. El editor produce HTML, que phpwcms almacena y genera tal como se introdujo; según la plantilla elegida, el formulario puede mostrar campos personalizados adicionales para contenido estructurado.

![El formulario de la parte de contenido WYSIWYG HTML con el editor de texto enriquecido y campos personalizados opcionales](/img/manual/es/wysiwyg-html/01-editor.webp)

## Añadir esta parte de contenido {/* #add-this-content-part */}

1. Abre **Artículos** en el menú principal y elige **Centro de artículos**.
2. Despliega el nivel y haz clic en el botón de lápiz de la fila del artículo.
3. Elige el tipo de contenido en la lista desplegable y haz clic en **Añadir nueva parte de contenido**.
4. Rellena el formulario y haz clic en **Guardar & cerrar**.

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Template | Selecciona una plantilla de parte de contenido de la lista, o déjala vacía para usar la predeterminada. Cambiarla recarga el formulario cuando la plantilla tiene campos personalizados. |
| HTML text | Introduce el contenido principal con tu editor de texto enriquecido configurado. |
| Custom fields | Campos opcionales definidos por la plantilla, como entradas de texto, áreas de texto, listas desplegables, casillas o campos numéricos. Sus etiquetas y opciones proceden de la plantilla. |

## Campos personalizados {/* #custom-fields */}

- Un campo personalizado puede ser una línea de texto, un área de texto multilínea, una selección de una lista, un número o un interruptor sí/no.
- La plantilla define qué campos personalizados aparecen en el formulario y cómo se muestra cada valor en la página.
- Un campo personalizado de área de texto puede usar tu editor de texto enriquecido o permanecer como texto plano, según la plantilla.
- Un campo personalizado se puede mostrar como texto plano, Markdown, HTML o con el editor de texto enriquecido.
- Los valores de un campo de selección proceden de una lista fija definida por la plantilla.

## Notas {/* #notes */}

:::note
El editor que ves depende del ajuste de usuario del backend: TinyMCE, CKEditor o una entrada de texto plano.
:::

:::note
Al guardar, se elimina el marcado vacío final del editor. Las etiquetas vacías que llevan una clase, un ID o un estilo se conservan, así que los iconos y espaciadores sobreviven.
:::

:::note
Los campos personalizados aparecen solo cuando una plantilla los define para esta parte de contenido.
:::

:::note
Si cambias la plantilla, los valores personalizados introducidos permanecen en el formulario como campos ocultos cuando su definición se traslada a otra plantilla.
:::

:::note
El contenido de tu editor se almacena tal como se introdujo, incluidos los saltos de línea.
:::

:::note
El título y el subtítulo de la parte de contenido aparecen encima del texto cuando la plantilla los muestra.
:::

:::note
Si un campo personalizado es un campo de selección, sus opciones las fija la plantilla. Solo puedes elegir de la lista mostrada.
:::

:::note
Si un campo personalizado tiene un valor predeterminado, el formulario muestra ese valor hasta que lo cambies.
:::

:::note
La altura del editor es fija y el texto más largo se desplaza dentro del área del editor.
:::

:::tip
Puedes dejar vacíos los campos personalizados opcionales. La plantilla decide si se muestra un campo vacío y cómo.
:::

:::tip
Puedes pegar contenido con formato de otros programas. Revisa el resultado, porque el editor puede conservar o eliminar parte del formato.
:::

## Véase también {/* #see-also */}

- [HTML](02-html.md) para marcado sin procesar
- [Texto plano](00-plaintext.md) para texto sin formato
- [Texto con imagen](01-text-with-image.md) para texto con una imagen
- [Perfil](../profile/01-profile.md) para el ajuste de tu editor de usuario del backend
