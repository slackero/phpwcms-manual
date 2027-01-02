---
title: Calendario
description: Gestiona eventos con fecha y reglas de repetición en el módulo de calendario y muéstralos en el frontend.
sidebar_position: 5
---

# Calendario

El módulo de calendario almacena eventos con fecha, hora, ubicación, descripción e imagen. El backend muestra los eventos en una vista mensual. Abre **Módulos** en el menú principal y elige **Calendario/Eventos**.

![Vista general del calendario con navegación por meses, números de semana, filas de día y botones para añadir por día](/img/manual/es/calendar/01-calendar.webp)

## Vista general del backend {/* #backend-overview */}

El encabezado de la página es **Calendario** y el panel principal es **Vista general del calendario**. Muestra el mes actual con una fila por día y números de semana en la columna izquierda.

- Haz clic en la flecha izquierda o derecha para cambiar el mes.
- Haz clic en **Hoy** para volver al mes actual.
- Haz clic en el botón de calendario con más en una fila de día para crear un evento en ese día.
- Haz clic en el botón de lápiz de un evento para editarlo, y en el botón de eliminar para quitarlo.

## Crear un evento {/* #create-an-event */}

1. Abre **Módulos** > **Calendario/Eventos**.
2. Haz clic en el botón de calendario con más de la fila de día.
3. Rellena **Qué** y la fecha en **Cuándo**.
4. Define **Hasta** para la fecha y hora de fin.
5. Activa **todo el día** cuando el evento no tenga hora.
6. Elige la regla de repetición en **Repeticiones**, y define **Periodo de tiempo** y **hasta** cuando se repita.
7. Rellena **Dónde**, **Calendario** y el enlace opcional.
8. Añade **Texto de avance**, **Descripción** y una **Imagen**.
9. Activa **Activado** y haz clic en **Guardar & cerrar**.

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| what | Título del evento obligatorio. |
| when | Fecha y hora de inicio. |
| to | Fecha y hora de fin. Por defecto, una hora después del inicio. |
| all day | Oculta los campos de hora y marca el evento como de todo el día. |
| repeats | Regla de repetición. Elige **No se repite**, **Diariamente**, **Semanalmente**, **Mensualmente**, **Anualmente** o una regla de día de la semana. |
| time period / till | Fecha de inicio y fin del rango de repetición. Se muestra cuando se selecciona una regla de repetición. |
| where | Ubicación del evento. También se usa como valor del filtro de lugar del frontend. |
| calendar | Etiquetas separadas por comas para filtrar eventos. |
| AID/alias/url | Destino del frontend para el enlace del evento. Genera el siguiente enlace en el frontend. |
| teaser text | Texto breve para vistas de lista. |
| description | Texto completo del evento en el editor WYSIWYG. |
| Image | Imagen del evento con las opciones **Enlarge**, **Lightbox**, **Descripción** y enlace. |
| Status | **Activado** muestra el evento en el frontend. |
| Save entry as duplicate | Almacena el evento de nuevo como copia nueva. |

:::note
El módulo no tiene parte de contenido. Muestra eventos en una página con la etiqueta de reemplazo `{CALENDAR}` en un artículo o plantilla.
:::

:::note
Las entradas de etiquetas se gestionan en el formulario del evento. No hay una página de gestión de etiquetas separada.
:::

:::note
Las reglas de repetición incluyen diaria, solo días laborables, de lunes a viernes, días de la semana individuales, semanal, mensual, anual, de miércoles a domingo y fines de semana.
:::

:::note
Las fechas de repetición solo se aplican dentro de **Periodo de tiempo** y **hasta**.
:::

:::note
**AID/alias/url** acepta un ID de página, un alias de artículo o una URL completa.
:::

:::note
Los eventos necesitan un estado activo y una fecha dentro del rango seleccionado para aparecer en las consultas del frontend.
:::

:::note
Los visitantes pueden cambiar el rango de fechas y el filtro de lugar en el frontend cuando la plantilla ofrece estos controles.
:::

## Véase también {/* #see-also */}

- Añade la etiqueta de reemplazo a una página: [Editar y publicar un artículo](../articles/02-edit-and-publish.md).
- Consulta las etiquetas de reemplazo: [Etiquetas de reemplazo](../../integrator/replacement-tags/01-overview.md).
- Explora los tipos de parte de contenido: [Partes de contenido](../content-parts/index.md).
