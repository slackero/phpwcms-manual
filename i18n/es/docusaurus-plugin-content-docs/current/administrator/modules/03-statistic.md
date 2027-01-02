---
title: "Estadísticas"
description: "Consulta informes sobre el estado de los artículos, descargas, suscripciones a boletines, registro SEO, encuestas, entradas del libro de visitas e inicios de sesión."
sidebar_position: 3
---

# Estadísticas

El módulo Estadísticas informa sobre datos que otras partes de phpwcms ya almacenan. Úsalo para comprobar el estado de los artículos, el tráfico de descargas, las suscripciones a boletines, los referentes de motores de búsqueda, los votos de encuestas, las entradas del libro de visitas y los inicios de sesión del backend. El módulo no registra estadísticas por sí mismo.

![Vista general del módulo Statistics con pestañas y recuentos de estado de artículos](/img/manual/es/statistic/01-statistics.webp)

## Abrir un informe {/* #open-a-report */}

1. Abre **Módulos** en el menú principal y elige **Estadísticas**.
2. Se abre la pestaña **Vista general**.
3. Elige una pestaña en la parte superior de la página.
4. Algunas pestañas aparecen solo cuando existen datos coincidentes. La pestaña **Usuario** solo es visible para administradores.
5. En las pestañas **Descargas** y **Registro SEO**, usa el campo **Buscar** y el botón de filtro para buscar.
6. Selecciona un valor en la lista de filas por página, o usa el campo de página y las flechas, para recorrer listas largas.

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Overview | Recuentos de estado de artículos, alias de imágenes, partes de contenido usadas y artículos caducados. |
| Downloads | Archivos del centro de archivos con tráfico de descargas. Muestra el nombre de archivo, los inicios de descarga, las descargas completadas y la fecha de subida. |
| Newsletter | Suscripciones a boletines con recuentos de suscriptores, recuentos de activaciones y el registro de cambios de suscriptores. |
| SEO Log | Cada visita de motor de búsqueda con fecha, dominio, posición y término de búsqueda, además de la lista de consultas **Top 20**. |
| Polls | Partes de contenido de encuesta con recuentos de participantes. |
| Guestbook | Partes de contenido de libro de visitas con recuentos de entradas. |
| User | Los últimos 100 inicios de sesión del backend con nombre de usuario y fecha de inicio de sesión. Solo administradores. |

## Pestaña Overview {/* #overview-tab */}

- La tarjeta **Vista general** muestra los artículos activos y los recuentos de estado de artículos: fecha de inicio no alcanzada, fecha de fin alcanzada, alias ausente y descripción ausente.
- Haz clic en **Completar alias o descripciones que faltan** para abrir la página de mantenimiento de alias y descripciones ausentes.
- La tarjeta **Alias de imágenes** muestra las imágenes del centro de archivos y las imágenes sin alias.
- La tarjeta **Contenidos utilizados** cuenta las partes de contenido activas por tipo. Haz clic en el nombre de una parte de contenido para listar los artículos que la usan.
- La tarjeta **Artículos caducados** enumera los artículos cuya fecha de fin ha pasado y los artículos activos sin fecha de fin. Haz clic en una fila o en el botón de lápiz para abrir el artículo.

## Pestaña Newsletter {/* #newsletter-tab */}

- La tarjeta **Boletín** enumera las listas de suscripción con recuentos de suscriptores.
- La tarjeta **Activaciones** muestra los suscriptores activados y desactivados.
- La tarjeta **Mutaciones de suscriptores** enumera los cambios recientes de suscriptores. La leyenda explica los números de acción: 1 = Re-subscribed, 2 = First time subscribed, 3 = Subscription confirmed, 4 = Unsubscribed.
- Haz clic en el botón de papelera para eliminar una entrada del registro.
- Haz clic en el botón de prohibición para añadir la dirección del suscriptor a la lista negra.
- Haz clic en el botón de estado para cambiar una dirección entre verificada y no verificada.

:::note
- La pestaña **Descargas** aparece solo cuando los archivos tienen tráfico de descargas.
- La pestaña **Boletín** aparece solo cuando existen direcciones de boletín.
- La pestaña **Encuestas** aparece solo cuando existen partes de contenido de encuesta activas.
- La pestaña **Libro de visitas** aparece solo cuando existen partes de contenido de libro de visitas activas.
- La pestaña **Registro SEO** usa su propio filtro, independiente del módulo SEO Log.
- La lista **Descargas** se puede ordenar por nombre de archivo, inicios de descarga, descargas completadas o fecha de subida.
- Las vistas de informes no cambian los datos de contenido. Las acciones de la pestaña **Boletín** cambian los datos de direcciones de boletín.
- El acceso al módulo sigue los ajustes del grupo de módulos del editor de grupos de usuarios.
:::

## Véase también {/* #see-also */}

- [Registro SEO](02-seolog.md)
- [Feed a artículo](01-feedimport.md)
- [Ajustes SEO](../seo-settings/01-seo-settings.md)
