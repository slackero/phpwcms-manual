---
title: Variables PHP
description: Define valores personalizados para un artículo que los scripts del sitio y las etiquetas de reemplazo pueden leer.
sidebar_position: 30
---

# Variables PHP

Usa la parte de contenido **Variables PHP** para almacenar valores personalizados para la página. No muestra nada en la página; los scripts del sitio y las etiquetas de reemplazo leen los valores, así que puedes definir opciones para cada artículo sin cambiar código.

![Bloque PHP variables en el editor de artículos](/img/manual/es/php-variables/01-editor.webp)

## Añadir esta parte de contenido {/* #add-this-content-part */}

1. Abre **Artículos** en el menú principal y elige **Centro de artículos**.
2. Despliega el nivel y haz clic en el botón de lápiz de la fila del artículo.
3. Elige el tipo de contenido en la lista desplegable y haz clic en **Añadir nueva parte de contenido**.
4. Rellena el formulario y haz clic en **Guardar & cerrar**.

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Variables | Valores personalizados con el formato `key = value`, un par por línea. Pon los valores de texto entre comillas. Se aceptan números y valores `true` o `false`. |

Ejemplo:

```text
accent_color = "#0055aa"
show_banner = true
map_key = "abc123"
```

### Escritura de valores {/* #writing-values */}

- Pon cada par `key = value` en su propia línea.
- Pon los valores de texto entre comillas dobles, especialmente el texto con espacios o puntuación.
- Escribe los números sin comillas y los interruptores como `true` o `false`.
- Omite una clave cuando el artículo no deba proporcionar un valor para ella.

## Notas {/* #notes */}

:::note
La parte de contenido no tiene salida en el frontend. Combina sus valores en el array global de valores personalizados para la página actual.
:::

:::note
Un campo vacío no añade valores.
:::

:::note
Los nombres de clave dependen de la configuración del sitio.
:::

:::note
Reutiliza nombres de clave de otros artículos que funcionan con el mismo script del sitio.
:::

:::note
La parte de contenido en sí no añade título ni contenido visible. Los ajustes comunes **Space before** y **Space after** siguen aplicándose.
:::

:::note
Si eliminas la parte de contenido, los valores ya no se proporcionan para la página.
:::

:::note
Los valores pueden ser leídos por scripts del sitio y etiquetas de reemplazo. Los cambios en el comportamiento del script se hacen fuera del editor de artículos.
:::

:::tip
Pregunta al integrador del sitio qué claves están disponibles.
:::

:::warning
Si dos partes de contenido de la misma página usan la misma clave, gana la parte de contenido que aparece más tarde en la página.
:::

:::warning
Los valores están disponibles para toda la página, no solo para el artículo donde aparece esta parte de contenido.
:::

## Véase también {/* #see-also */}

- [Etiquetas de reemplazo](../../integrator/replacement-tags/01-overview.md)
- [Scripts de frontend](../../integrator/frontend-scripts/01-frontend-scripts.md)
- [Alias de parte de contenido](29-contentpart-alias.md)
