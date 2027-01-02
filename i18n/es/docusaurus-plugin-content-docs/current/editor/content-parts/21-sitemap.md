---
title: Sitemap
description: Muestra los niveles de estructura bajo un nivel inicial como una lista anidada con enlaces de artículo opcionales.
sidebar_position: 21
---

# Sitemap

Usa la parte de contenido **Sitemap** para recorrer los niveles de estructura bajo un nivel inicial e imprimirlos como una lista anidada. Puedes añadir los artículos marcados para sitemap de cada nivel.

![Formulario de la parte de contenido Sitemap](/img/manual/es/sitemap/01-editor.webp)

## Añadir esta parte de contenido {/* #add-this-content-part */}

1. Abre **Articles** en el menú principal y elige **Article center**.
2. Despliega el nivel y haz clic en el botón de lápiz de la fila del artículo.
3. Elige el tipo de contenido en la lista desplegable y haz clic en **Add new content part**.
4. Rellena el formulario y haz clic en **Save & close**.

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Before | HTML opcional mostrado antes del sitemap. |
| After | HTML opcional mostrado después del sitemap. |
| Level icon | URL de imagen usada como icono de viñeta de cada entrada de nivel de estructura. |
| Article icon | URL de imagen usada como icono de viñeta de cada entrada de artículo. |
| Start at | Nivel de estructura donde comienza la lista. **Index (website start)** comienza en el nivel superior. |
| Display | Elige **Structure levels only** o **Structure levels + articles**. |
| Without start level | No imprime el nivel inicial como primera entrada; imprime solo sus niveles hijos. |
| Level class | Clase CSS para la lista de niveles. |
| Article class | Clase CSS para la lista de artículos. |
| Counter | Elige **Add to class name** para añadir el número de profundidad de anidamiento a ambos nombres de clase. |

## Configurar el sitemap {/* #configure-the-sitemap */}

1. Elige el nivel **Start at**. **Index (website start)** comienza en el nivel superior de la estructura.
2. Elige **Display**: **Structure levels only** o **Structure levels + articles**.
3. Opcional: activa **Without start level** para omitir el nivel inicial e imprimir solo sus niveles hijos.
4. Opcional: introduce el HTML **Before** y **After** mostrado alrededor del sitemap.
5. Opcional: introduce las URL de imagen **Level icon** y **Article icon** usadas como iconos de viñeta.
6. Opcional: introduce una **Level class** y una **Article class**, y elige **Add to class name** en **Counter**.
7. Haz clic en **Save & close**.

## Notas {/* #notes */}

:::note
Un nivel con una redirección enlaza directamente a su destino de redirección.
:::

:::note
Un nivel enumera sus artículos solo cuando más de un artículo está marcado para el sitemap.
:::

:::note
Los artículos siguen el orden de artículos del nivel de estructura. Los artículos con una prioridad se enumeran primero.
:::

:::warning
Solo aparecen los niveles visibles para los visitantes. Se omiten los niveles ocultos, los niveles que solo los usuarios registrados pueden abrir y los niveles marcados **No sitemap**.
:::

:::warning
Los artículos aparecen solo cuando el artículo está activo, visible y tiene activado el interruptor de estado **Sitemap**.
:::

## Véase también {/* #see-also */}

- [Menú de artículos](18-article-menu.md)
- [Árbol de estructura](../structure/01-structure-tree.md)
- [Mover y ordenar](../articles/03-move-and-sort.md)
