---
title: "HTML"
description: "Genera un bloque HTML sin procesar editado en un editor de código fuente."
sidebar_position: 2
---

# HTML

Usa la parte de contenido **HTML** para colocar tu propio marcado HTML en una página. Editas el marcado en un editor de código fuente y el frontend lo genera sin cambios, sin limpiarlo, reformatearlo ni escaparlo.

![El formulario de la parte de contenido HTML con el editor de código fuente Plain html](/img/manual/es/html/01-editor.webp)

## Añadir esta parte de contenido {/* #add-this-content-part */}

1. Abre **Artículos** en el menú principal y elige **Centro de artículos**.
2. Despliega el nivel y haz clic en el botón de lápiz de la fila del artículo.
3. Elige el tipo de contenido en la lista desplegable y haz clic en **Añadir nueva parte de contenido**.
4. Rellena el formulario y haz clic en **Guardar & cerrar**.

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Template | Selecciona una plantilla de parte de contenido de la lista, o déjala vacía para usar la predeterminada. |
| Plain html | Introduce el marcado HTML. El campo abre un editor de código con resaltado de sintaxis HTML. |

## Ejemplo {/* #example */}

Introduce el marcado directamente en el campo **HTML simple**:

```html
<div class="notice">
  <p>This block is written by hand.</p>
</div>
```

El marcado se coloca en la página tal como se introdujo, sin limpieza del editor.

## Notas {/* #notes */}

:::note
El marcado se almacena exactamente como lo escribes. Se conservan los saltos de línea, la sangría y el marcado final.
:::

:::note
Esta parte de contenido no tiene editor de texto enriquecido, así que no se ejecuta ninguna limpieza del editor al guardar.
:::

:::note
Las etiquetas de marcado del texto se generan tal como se introdujeron. Las etiquetas de reemplazo globales como `{SITE}` se siguen resolviendo en la pasada de reemplazo.
:::

:::note
Si se selecciona una plantilla, su título y subtítulo se muestran alrededor del marcado cuando la plantilla los define.
:::

:::note
El editor aplica resaltado de sintaxis HTML mientras escribes. El resaltado es solo una ayuda de edición y no cambia el marcado almacenado.
:::

:::warning
La salida no se sanitiza. Introduce solo marcado de confianza y comprueba la página después de guardar.
:::

:::warning
Comprueba la página después de guardar, porque las etiquetas mal formadas o desequilibradas pueden afectar al layout circundante.
:::

## Véase también {/* #see-also */}

- [WYSIWYG HTML](03-wysiwyg-html.md) para editar texto con formato con un editor de texto enriquecido
- [Código](04-code.md) para mostrar código como código en lugar de renderizarlo
- [Texto plano](00-plaintext.md) para texto plano sin marcado
- [Etiquetas de reemplazo](../../integrator/replacement-tags/01-overview.md)
