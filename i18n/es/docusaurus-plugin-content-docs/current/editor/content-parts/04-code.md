---
title: "Código"
description: "Publica fragmentos de código fuente escapados para mostrarlos como código."
sidebar_position: 4
---

# Código

Usa la parte de contenido **Código** para mostrar código fuente como código fuente: phpwcms escapa el texto y lo muestra dentro de un bloque de código. El fragmento nunca se ejecuta, y los marcadores como las etiquetas de reemplazo se muestran literalmente.

![El formulario de la parte de contenido Code con el editor de código fuente](/img/manual/es/code/01-editor.webp)

## Añadir esta parte de contenido {/* #add-this-content-part */}

1. Abre **Artículos** en el menú principal y elige **Centro de artículos**.
2. Despliega el nivel y haz clic en el botón de lápiz de la fila del artículo.
3. Elige el tipo de contenido en la lista desplegable y haz clic en **Añadir nueva parte de contenido**.
4. Rellena el formulario y haz clic en **Guardar & cerrar**.

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Template | Selecciona una plantilla de parte de contenido de la lista, o déjala vacía para usar la predeterminada. |
| Code | Introduce el código fuente. El campo abre un editor de código con resaltado de sintaxis PHP. |

## Ejemplo {/* #example */}

Introduce el fragmento directamente en el campo **Código**:

```php
<?php
echo "Hello world";
?>
```

El fragmento se muestra tal como se escribió y no se ejecuta.

## Notas {/* #notes */}

:::note
El código se almacena sin recortar. Las líneas en blanco iniciales del fragmento se conservan.
:::

:::note
Los caracteres HTML como `<`, `>` y `&` se escapan, así que el marcado se muestra en lugar de interpretarse.
:::

:::note
Se conservan los espacios, y cada tabulación se muestra como cuatro espacios.
:::

:::note
Los corchetes y llaves se convierten en entidades HTML, así que la sintaxis de etiquetas de reemplazo del fragmento se muestra literalmente y nunca se procesa.
:::

:::note
Si la plantilla no envuelve el código en un elemento `<pre>`, los saltos de línea se convierten en saltos de línea HTML.
:::

:::note
El resaltado de sintaxis del editor sigue la sintaxis de PHP. Es solo una ayuda de edición y no afecta al texto almacenado.
:::

:::note
El título y el subtítulo de la parte de contenido aparecen encima del bloque de código cuando la plantilla los muestra.
:::

:::note
Las líneas largas no se ajustan a menos que la plantilla proporcione ajuste de línea.
:::

:::tip
Comprueba la página después de guardar para confirmar que el bloque de código queda en el layout previsto.
:::

## Véase también {/* #see-also */}

- [HTML](02-html.md) y [WYSIWYG HTML](03-wysiwyg-html.md) para renderizar marcado en lugar de mostrarlo
- [Texto plano](00-plaintext.md) para texto sin formato sin bloque de código
