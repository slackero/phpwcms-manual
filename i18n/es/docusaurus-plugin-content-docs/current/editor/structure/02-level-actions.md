---
title: Acciones de nivel
description: Añade, copia, mueve y edita niveles de estructura con el menú Actions y el formulario del nivel.
sidebar_position: 2
---

# Acciones de nivel

Cada fila de nivel del árbol de estructura tiene un menú **Acciones**. Úsalo para añadir niveles y artículos, reordenar o copiar niveles y eliminarlos.

![Menú Actions de un nivel de estructura](/img/manual/es/level-actions/01-actions-menu.webp)

1. Abre **Artículos** en el menú principal y elige **Centro de artículos**.
2. Haz clic en **Acciones** en la fila del nivel con el que quieres trabajar.
3. Elige una acción:

   | Acción | Qué hace |
   | ------ | ------------ |
   | **Insertar nivel de estructura** | Abre el formulario del nivel. El nuevo nivel se coloca dentro del nivel actual. |
   | **Crear nuevo artículo** | Abre el formulario del artículo con este nivel ya seleccionado. |
   | **Copiar nivel de estructura** | Marca el nivel para copiarlo. Después aparece un botón de pegar en las otras filas de nivel. Haz clic en el botón de pegar de la fila del nivel de destino. Su información sobre herramientas dice **Pegar en nivel de estructura**. Esto copia el nivel allí junto con sus artículos y niveles hijos. |
   | **Eliminar nivel de estructura** | Marca el nivel para moverlo. Después aparece un botón de pegar en las otras filas de nivel. Haz clic en el botón de pegar de la fila del nivel de destino. Su información sobre herramientas dice **Pegar en nivel de estructura**. Esto mueve el nivel allí. |
   | **Orden ascendente** | Mueve el nivel una posición hacia arriba entre sus vecinos. |
   | **Orden descendente** | Mueve el nivel una posición hacia abajo entre sus vecinos. |
   | **Eliminar el nivel de estructura** | Marca el nivel y todo lo que contiene como eliminados. |

:::note
Los comandos de ordenación solo funcionan cuando el nivel tiene un vecino en esa dirección. Un nivel no se puede mover dentro de sí mismo.
:::

## Editar un nivel de estructura {/* #edit-a-structure-level */}

Haz clic en el botón de lápiz para abrir el formulario del nivel.

![Formulario de nivel de estructura](/img/manual/es/level-actions/02-level-form.webp)

La cabecera del formulario muestra el nivel padre, por ejemplo **Site structure (Child of): Home**. Los campos más comunes:

| Campo | Uso |
| ----- | --- |
| **Título de la categoría** | El nombre que se muestra en los menús y el árbol de estructura. Obligatorio. |
| **Título alternativo de categoría** | Un segundo nombre para el nivel, si lo necesitas. |
| **Alias de la categoría** | La parte de la dirección web de este nivel. Los botones junto a él rellenan el alias a partir del título y del padre. |
| **Título de pág.** | Sobrescribe el título de página en la pestaña del navegador. |
| **Palabras clave** | Palabras clave para los motores de búsqueda. |
| **Información sobre la categoría** | Texto de descripción libre para el nivel. |
| **Plantilla** | La plantilla de layout usada para las páginas de este nivel. |
| **Configuración** | Archivo de ajustes opcional que sobrescribe los ajustes predeterminados para este nivel. |
| **Valor de ordenamiento** | Posición manual entre los niveles hermanos. |
| **Orden de los artículos asignados** | Cómo se enumeran los artículos de este nivel: manualmente, por fecha o por título, ascendente o descendente. |

Más interruptores de visibilidad, caché, búsqueda y uso compartido social aparecen más abajo en el formulario. Usa **Actualizar el contenido** para guardar y permanecer en el formulario, **Guardar & cerrar** para guardar y volver al árbol de estructura, o **Cancelar** para salir sin guardar.

La sección **Estado dentro del menú** contiene los interruptores de visibilidad:

| Interruptor | Efecto |
| --- | --- |
| **Oculto** | El nivel sigue siendo accesible por URL pero se omite en los menús |
| **Visible cuando está activo** | Muestra el nivel en los menús solo mientras está activo |
| **Visible sólo para usuarios registrados** | Bloquea el nivel y cada nivel debajo de él para visitantes anónimos; se les envía al formulario de inicio de sesión del frontend |

Consulta [Proteger contenido con inicio de sesión del frontend](../protect-content/01-protect-content.md) para la configuración del formulario de inicio de sesión y los interruptores relacionados de partes de contenido y archivos.

:::tip
Cuando `usergroup_support` está habilitado en `include/config/conf.inc.php`, el formulario muestra un selector adicional **Acceso (Grupos de usuarios)**. El ajuste es experimental y el frontend aún no evalúa los grupos almacenados.
:::

## Pasos siguientes {/* #next-steps */}

- Aprende cómo se organiza el árbol: [Árbol de estructura](01-structure-tree.md).
- Crea un artículo dentro de un nivel: [Crear un artículo](../articles/01-create-article.md).
- Reordena niveles y artículos: [Mover y ordenar](../articles/03-move-and-sort.md).
