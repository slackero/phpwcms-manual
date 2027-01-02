---
title: "Registro SEO"
description: "Revisa los referentes de motores de búsqueda, los términos de búsqueda y los recuentos de visitas recopilados en el frontend."
sidebar_position: 2
---

# Registro SEO

El módulo Registro SEO enumera los visitantes que llegaron desde resultados de motores de búsqueda. Cada fila combina las visitas repetidas de un dominio y una consulta, de modo que puedes ver qué motores de búsqueda remiten visitantes y qué términos de búsqueda usan. El registro se completa automáticamente cuando los visitantes hacen clic en un resultado de búsqueda.

![Listado del módulo SEO Log con filtro de búsqueda y tabla de resultados vacía](/img/manual/es/seolog/01-seolog.webp)

## Ver el registro {/* #view-the-log */}

1. Abre **Módulos** en el menú principal y elige **Registro SEO**.
2. Lee la tabla. Las filas se ordenan por número de visitas, de mayor a menor.
3. Haz clic en un dominio para abrir la URL completa del referente en una ventana nueva.
4. Introduce uno o más términos de búsqueda en el campo **Buscar** para filtrar la lista.
5. Haz clic en el botón de filtro para aplicar el filtro.
6. Usa el campo de página y los botones de flecha para moverte entre páginas.
7. Selecciona un valor en la lista de filas por página para cambiar el número de entradas por página.

## Filtrar y paginar {/* #filter-and-paginate */}

1. Introduce una palabra o frase, por ejemplo un término de búsqueda o un nombre de dominio, en el campo **Buscar**.
2. Haz clic en el botón **Filtro**. La lista muestra las filas en las que el dominio o la consulta contiene cualquiera de los términos introducidos.
3. Introduce varios términos separados por espacios para buscar filas que coincidan con cualquiera de ellos.
4. Vacía el campo y haz clic de nuevo en **Filtro** para mostrar todas las filas.
5. Cambia el valor de la lista de filas por página para ajustar el tamaño de página.
6. Introduce un número de página en el campo de página o haz clic en los botones de flecha para cambiar de página.

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Count | Número de visitas del mismo dominio y consulta. |
| Domain / Referrer | Dominio del motor de búsqueda. El enlace abre la URL completa del referente. |
| Query | Términos de búsqueda que introdujo el visitante. |
| Search... | Campo de filtro. Separa varios términos con espacios. La lista muestra las filas que coinciden con cualquier término. |
| Page | Número de página actual y número total de páginas. |
| Rows per page | Número de filas de cada página: 10, 25, 50, 100, 250 o All. |

:::note
- El registro almacena solo referentes de motores de búsqueda. Las visitas directas y los referentes sin una consulta de búsqueda reconocible no se registran.
- El filtrado busca juntos el dominio y la consulta. Vacía el campo y aplica el filtro para mostrar de nuevo todas las filas.
- El filtro permanece activo hasta que lo vacías o cierras la sesión.
- El registro no tiene limpieza automática. Las entradas permanecen hasta que se eliminan de la base de datos.
- El módulo no tiene botón de eliminación para las entradas del registro.
- Las visitas repetidas del mismo dominio y consulta se agrupan en una fila. La columna **Cantidad** muestra el número total de esas visitas.
- La pestaña **Registro SEO** del módulo Statistics muestra los mismos datos con fechas y posiciones.
- El acceso al módulo sigue los ajustes del grupo de módulos del editor de grupos de usuarios.
:::

:::tip
Si la lista permanece vacía, comprueba que el registro de referentes de motores de búsqueda esté habilitado en la configuración del sitio.
:::

## Véase también {/* #see-also */}

- [Estadísticas](03-statistic.md)
- [Feed a artículo](01-feedimport.md)
- [Ajustes SEO](../seo-settings/01-seo-settings.md)
