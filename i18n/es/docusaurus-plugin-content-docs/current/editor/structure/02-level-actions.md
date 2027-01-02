---
title: Acciones de nivel
description: Añade, copia, mueve y edita niveles de estructura con el menú Actions y el formulario del nivel.
sidebar_position: 2
---

# Acciones de nivel

Cada fila de nivel del árbol de estructura tiene un menú **Actions**. Úsalo para añadir niveles y artículos, reordenar o copiar niveles y eliminarlos.

![Menú Actions de un nivel de estructura](/img/manual/es/level-actions/01-actions-menu.webp)

1. Abre **Articles** en el menú principal y elige **Article center**.
2. Haz clic en **Actions** en la fila del nivel con el que quieres trabajar.
3. Elige una acción:

   | Acción | Qué hace |
   | ------ | ------------ |
   | **Insert structure level** | Abre el formulario del nivel. El nuevo nivel se coloca dentro del nivel actual. |
   | **Create new article** | Abre el formulario del artículo con este nivel ya seleccionado. |
   | **Copy structure level** | Marca el nivel para copiarlo. Después aparece un botón de pegar en las otras filas de nivel. Haz clic en el botón de pegar de la fila del nivel de destino. Su información sobre herramientas dice **Paste in structure level**. Esto copia el nivel allí junto con sus artículos y niveles hijos. |
   | **Cut structure level** | Marca el nivel para moverlo. Después aparece un botón de pegar en las otras filas de nivel. Haz clic en el botón de pegar de la fila del nivel de destino. Su información sobre herramientas dice **Paste in structure level**. Esto mueve el nivel allí. |
   | **Sort up** | Mueve el nivel una posición hacia arriba entre sus vecinos. |
   | **Sort down** | Mueve el nivel una posición hacia abajo entre sus vecinos. |
   | **Delete structure level** | Marca el nivel y todo lo que contiene como eliminados. |

:::note
Los comandos de ordenación solo funcionan cuando el nivel tiene un vecino en esa dirección. Un nivel no se puede mover dentro de sí mismo.
:::

## Editar un nivel de estructura {/* #edit-a-structure-level */}

Haz clic en el botón de lápiz para abrir el formulario del nivel.

![Formulario de nivel de estructura](/img/manual/es/level-actions/02-level-form.webp)

La cabecera del formulario muestra el nivel padre, por ejemplo **Site structure (Child of): Home**. Los campos más comunes:

| Campo | Uso |
| ----- | --- |
| **Category title** | El nombre que se muestra en los menús y el árbol de estructura. Obligatorio. |
| **Category alternative title** | Un segundo nombre para el nivel, si lo necesitas. |
| **Alias this category** | La parte de la dirección web de este nivel. Los botones junto a él rellenan el alias a partir del título y del padre. |
| **Page title** | Sobrescribe el título de página en la pestaña del navegador. |
| **Keywords** | Palabras clave para los motores de búsqueda. |
| **Category infotext** | Texto de descripción libre para el nivel. |
| **Template** | La plantilla de layout usada para las páginas de este nivel. |
| **Settings** | Archivo de ajustes opcional que sobrescribe los ajustes predeterminados para este nivel. |
| **Sort value** | Posición manual entre los niveles hermanos. |
| **Ordering of assigned articles** | Cómo se enumeran los artículos de este nivel: manualmente, por fecha o por título, ascendente o descendente. |

Más interruptores de visibilidad, caché, búsqueda y uso compartido social aparecen más abajo en el formulario. Usa **Update** para guardar y permanecer en el formulario, **Save & close** para guardar y volver al árbol de estructura, o **Cancel** para salir sin guardar.

La sección **Frontend menu status** contiene los interruptores de visibilidad:

| Interruptor | Efecto |
| --- | --- |
| **Hidden** | El nivel sigue siendo accesible por URL pero se omite en los menús |
| **Visible when active** | Muestra el nivel en los menús solo mientras está activo |
| **Visible for users logged on only** | Bloquea el nivel y cada nivel debajo de él para visitantes anónimos; se les envía al formulario de inicio de sesión del frontend |

Consulta [Proteger contenido con inicio de sesión del frontend](../protect-content/01-protect-content.md) para la configuración del formulario de inicio de sesión y los interruptores relacionados de partes de contenido y archivos.

:::tip
Cuando `usergroup_support` está habilitado en `include/config/conf.inc.php`, el formulario muestra un selector adicional **Access (User groups)**. El ajuste es experimental y el frontend aún no evalúa los grupos almacenados.
:::

## Pasos siguientes {/* #next-steps */}

- Aprende cómo se organiza el árbol: [Árbol de estructura](01-structure-tree.md).
- Crea un artículo dentro de un nivel: [Crear un artículo](../articles/01-create-article.md).
- Reordena niveles y artículos: [Mover y ordenar](../articles/03-move-and-sort.md).
