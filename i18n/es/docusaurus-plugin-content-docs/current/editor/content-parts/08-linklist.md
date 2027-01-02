---
title: "Lista de enlaces"
description: "Renderiza una entrada por línea como una lista de enlaces controlada por plantilla con destinos y títulos."
sidebar_position: 8
---

# Lista de enlaces

Usa la parte de contenido **Lista de links** para añadir una lista de enlaces. Introduces una entrada por línea en texto plano, con un nombre, una URL y un título de información sobre herramientas opcional; la plantilla elegida define cómo se renderiza cada enlace.

![El formulario de la parte de contenido Link list con el área de texto Link list](/img/manual/es/linklist/01-editor.webp)

## Añadir esta parte de contenido {/* #add-this-content-part */}

1. Abre **Artículos** en el menú principal y elige **Centro de artículos**.
2. Despliega el nivel y haz clic en el botón de lápiz de la fila del artículo.
3. Elige el tipo de contenido en la lista desplegable y haz clic en **Añadir nueva parte de contenido**.
4. Rellena el formulario y haz clic en **Guardar & cerrar**.

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Template | Selecciona una plantilla de parte de contenido de la lista, o déjala vacía para usar la predeterminada. |
| Link list | Introduce una entrada por línea con el formato `name \| link \| title`. El título es opcional. |

## Sintaxis de línea {/* #line-syntax */}

Separa los campos con una barra vertical `|`. El tercer campo, el título, es opcional.

```text
phpwcms home | https://www.phpwcms.org/ | The phpwcms website
Support forum | https://forum.phpwcms.org/ | EN and DE boards
https://www.phpwcms.org/
```

- Una línea con un nombre, un enlace y un título muestra el nombre como texto del enlace y el título como información sobre herramientas.
- Una línea con solo una URL usa la URL como destino del enlace y como texto del enlace.
- Para añadir un destino de marco, escríbelo como segunda palabra del campo de enlace, por ejemplo `https://example.org/ _blank`.

## Notas {/* #notes */}

:::note
Si el título está vacío, el enlace no tiene información sobre herramientas.
:::

:::note
Varios espacios en una línea se contraen a uno antes de guardar.
:::

:::note
El destino del marco se toma de la segunda palabra separada por espacios del campo de enlace.
:::

:::note
La plantilla controla el envoltorio de la lista y el marcado de cada entrada. Las plantillas incluidas renderizan una lista desordenada de enlaces.
:::

:::note
El título y el subtítulo de la parte de contenido aparecen encima de la lista cuando la plantilla los muestra.
:::

:::warning
Sin entradas, el bloque de lista no se genera en absoluto.
:::

## Véase también {/* #see-also */}

- [Enlace y correo](07-link-email.md) para un enlace directo o una dirección de correo
- [Lista de archivos](16-filelist.md) para una lista de descargas
- [Artículo teaser/enlace](17-teaser-link-article.md)
