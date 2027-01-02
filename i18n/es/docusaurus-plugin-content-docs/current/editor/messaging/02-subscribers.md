---
title: Suscriptores de newsletter
description: Consulta, filtra, importa y exporta suscriptores de newsletter y su estado de verificación.
sidebar_position: 2
---

# Suscriptores de newsletter

La lista de suscriptores contiene cada dirección de correo que se suscribe a tus newsletters. Abre **Mensajes** en el menú principal y elige **Suscriptores del boletín** para ver la lista, comprobar el estado de verificación, importar direcciones desde un archivo CSV o exportar la lista.

:::note
Solo los usuarios superadministradores pueden abrir la página. El menú **Mensajes** también requiere permisos de newsletter en tu grupo de usuarios.
:::

![Vista general de Newsletter subscribers con botones de acción, filtros y tabla de suscriptores](/img/manual/es/communication-subscribers/01-subscribers.webp)

## Lista de suscriptores {/* #subscriber-list */}

La tarjeta **Overview Subscribers** enumera todos los suscriptores con las columnas **Correo electrónico** y **Nombre**. Los controles de paginación están en la barra de herramientas de filtro encima de la tabla y aparecen cuando la lista tiene más de una página.

Usa la barra de herramientas encima de la tabla:

- **Añadir destinatario** abre el formulario para un suscriptor nuevo.
- **Eliminar duplicados** elimina las direcciones de correo duplicadas de la lista.
- **Importar** abre la página de importación CSV.
- **Exportar selección** descarga la lista de suscriptores como un archivo de tabla HTML llamado `*_newsletterRecipients.html`.

Usa la fila de filtros para restringir la lista:

- El botón de ojo muestra los suscriptores activos.
- El botón de ojo tachado muestra los suscriptores inactivos.
- El botón de sobre muestra los suscriptores de las listas de newsletter.
- Introduce un término en el cuadro de filtro para filtrar por dirección de correo o nombre, y haz clic en **Filtro**.

Cada fila ofrece tres acciones:

- El botón de lápiz abre el suscriptor para editarlo.
- El botón de ojo marca el suscriptor como verificado. Un ojo verde significa verificado; haz clic en él para cambiar la dirección a no verificada.
- El botón de papelera elimina solo esa fila de suscriptor. Las entradas duplicadas de la misma dirección permanecen en la lista; usa **Eliminar duplicados** para eliminarlas.

## Añadir o editar un suscriptor {/* #add-or-edit-a-subscriber */}

1. Haz clic en **Añadir destinatario** o en el botón de lápiz de un suscriptor.
2. Rellena **Correo electrónico** y **Nombre**.
3. Selecciona las listas **Subscripción** a las que pertenece el suscriptor.
4. Activa **Estado** **Activado** cuando la dirección esté verificada.
5. Haz clic en **Crear contenido** o **Actualizar el contenido** para guardar y permanecer en el formulario, **Guardar & cerrar** para guardar y volver a la lista, o **Cerrar** para volver sin guardar.

:::note
Una fila de suscriptor puede pertenecer a más de una lista de suscripción.
:::

:::note
Los suscriptores se registran mediante la parte de contenido de suscripción a newsletter y confirman su dirección mediante el enlace de verificación del correo de registro.
:::

## Importación CSV {/* #csv-import */}

1. Haz clic en **Importar** para abrir la tarjeta **Importación de destinatarios del boletín**.
2. Prepara un archivo CSV o TXT con un suscriptor por línea y la dirección de correo en la primera columna. La página muestra el formato como `emailA;nameA` y `"emailB";"nameB"`.
3. Haz clic en **Seleccionar archivo CSV** y elige el archivo.
4. Introduce el **Delimitador**. El valor predeterminado es `;`.
5. Selecciona las listas **Subscripción** para las direcciones importadas.
6. Activa **Estado** **Activado** cuando las direcciones importadas estén verificadas.
7. Envía el formulario para importar las direcciones. La página de resultados informa de las entradas importadas.

:::note
La importación lee la dirección de correo de la primera columna y el nombre de la segunda columna.
:::

## Exportación {/* #export */}

Haz clic en **Exportar selección** para descargar la lista de suscriptores como un archivo de tabla HTML llamado `*_newsletterRecipients.html`. La exportación respeta el filtro activo y la selección de activos o inactivos. Contiene las columnas **verified**, **Correo electrónico**, **Nombre**, **Última modificación**, **Todos** y una columna por cada lista de suscripción. La descarga se abre en una pestaña o ventana nueva del navegador.

## Pasos siguientes {/* #next-steps */}

- Escribe y envía un número: [Newsletter](01-newsletter.md).
- Crea listas de suscripción: [Suscripciones a newsletter](03-subscriptions.md).
- Añade el formulario de suscripción a una página: [Parte de contenido Newsletter](../content-parts/27-newsletter-cp.md).
