---
title: Glosario
description: Gestiona términos de glosario y muéstralos como palabras clave resaltadas y una parte de contenido de glosario en el frontend.
sidebar_position: 13
---

# Glosario

El módulo Glossary almacena definiciones de términos y convierte etiquetas de glosario explícitas en el contenido del frontend en informaciones sobre herramientas. También ofrece una parte de contenido **Complemento (plug-in)** que enumera términos de glosario con un filtro alfabético. Abre **Módulos** en el menú principal y elige **Glosario**.

![Backend de Glossary con el botón Create glossary entry, búsqueda y columnas Title, Keyword, Tag y Actions](/img/manual/es/glossary/01-glossary.webp)

## Crear una entrada de glosario {/* #create-a-glossary-entry */}

1. Abre **Módulos** > **Glosario**.
2. Haz clic en **Crear entrada de glosario**.
3. Introduce el término en **Título de glosario**.
4. Introduce las palabras clave separadas por comas en **Palabra clave de glosario**.
5. Rellena **Etiqueta de glosario** cuando filtres entradas por etiqueta.
6. Escribe la definición en **Descripción de glosario**.
7. Activa **Etiquetar palabra clave de glosario en frontend** para que la entrada esté disponible para etiquetas de glosario en páginas.
8. Activa **Activado** y guarda la entrada.

## Vista de lista {/* #list-view */}

La lista muestra **Título**, **Palabra clave**, **Tag** y **Acciones**.

- Escribe en el campo de búsqueda y haz clic en el botón de búsqueda para filtrar entradas.
- Usa los botones de estado para cambiar entre entradas activas e inactivas.
- Elige el número de filas por página en el selector de la lista.
- Usa las acciones para editar o eliminar una entrada.

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Glossary title | Nombre del término mostrado en listas e informaciones sobre herramientas. |
| Glossary keyword | Palabras clave separadas por comas que activan la información sobre herramientas. |
| Glossary tag | Etiqueta para filtrar en la parte de contenido de glosario. |
| Glossary description | Texto de definición mostrado en la información sobre herramientas y las listas. |
| Tag glossary keyword in frontend | Requerido para etiquetas de glosario: solo las entradas con este indicador activado se resuelven en informaciones sobre herramientas. |
| Activated | Estado de la entrada. Las entradas inactivas no aparecen en el frontend. |

## Usar la parte de contenido Glossary {/* #use-the-glossary-content-part */}

1. Abre **Artículos** y edita el artículo que debe mostrar el glosario.
2. Añade la parte de contenido **Complemento (plug-in)** y selecciona el módulo **Glosario**.
3. Rellena los campos.
4. Haz clic en **Guardar & cerrar**.

| Ajuste | Finalidad |
| --- | --- |
| Template | Archivo de plantilla para la lista de palabras clave. Déjalo vacío para la plantilla predeterminada. |
| Glossary filter | Grupos de navegación alfabética, por ejemplo `A B C D E ... Z` o `A-D E-H ... W-Z`. |
| List view | **Número máx. de palabras de la descripción** limita la longitud de la definición en la lista. |
| Glossary tag | Muestra solo entradas con esta etiqueta. |
| No entry found text | Mensaje mostrado cuando el filtro no devuelve entradas. |

## Informaciones sobre herramientas del frontend {/* #frontend-tooltips */}

Marca un término en el contenido con la etiqueta de glosario:

```text
[glossary CMS]content management system[/glossary]
```

El módulo convierte este marcado en una información sobre herramientas. La palabra clave entre `[glossary ` y `]` debe coincidir con una palabra clave de una entrada activa que tenga **Etiquetar palabra clave de glosario en frontend** activado. La entrada coincidente proporciona el título y la descripción para la información sobre herramientas. El texto visible entre las etiquetas se envuelve en un elemento con la clase CSS `glossary`. El módulo no analiza automáticamente el texto de la página en busca de palabras clave; solo las etiquetas de glosario explícitas crean informaciones sobre herramientas.

:::note
Una información sobre herramientas necesita una entrada activa con **Etiquetar palabra clave de glosario en frontend** activado.
:::

:::note
La coincidencia de palabras clave es exacta por palabra clave separada por comas. La etiqueta de glosario debe usar la forma exacta de palabra clave de la entrada.
:::

:::note
La parte de contenido de glosario enumera entradas y admite el filtro alfabético. No añade etiquetas de glosario al texto de la página.
:::

:::note
El texto del glosario también participa en la búsqueda del frontend.
:::

:::tip
Para el formulario de la parte de contenido, añade la parte de contenido **Complemento (plug-in)** y elige el módulo glossary. Consulta [Editar y publicar un artículo](../articles/02-edit-and-publish.md).
:::

## Véase también {/* #see-also */}

- Añade la parte de contenido de glosario a una página: [Editar y publicar un artículo](../articles/02-edit-and-publish.md).
- Explora los tipos de parte de contenido: [Partes de contenido](../content-parts/index.md).
- Consulta las etiquetas de reemplazo: [Etiquetas de reemplazo](../../integrator/replacement-tags/01-overview.md).
