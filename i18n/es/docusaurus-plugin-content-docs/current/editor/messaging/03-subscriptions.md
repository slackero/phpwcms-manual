---
title: Suscripciones a newsletter
description: Crea y gestiona listas de suscripción que agrupan destinatarios de newsletter.
sidebar_position: 3
---

# Suscripciones a newsletter

Las listas de suscripción agrupan destinatarios de newsletter, por ejemplo una lista por tema o por idioma. Abre **Communication** en el menú principal y elige **Newsletter subscriptions** para ver todas las listas, sus recuentos de suscriptores y sus acciones.

:::note
Solo los usuarios superadministradores pueden abrir la página. El menú **Communication** también requiere permisos de newsletter en tu grupo de usuarios.
:::

![Vista general de Newsletter subscriptions con lista vacía y botones Create new mailing list](/img/manual/es/communication-subscriptions/01-subscriptions.webp)

## Lista de suscripciones {/* #subscription-list */}

La tarjeta **Overview Newsletter subscriptions** enumera cada lista. Cuando aún no existe ninguna lista de suscripción, la tarjeta permanece vacía.

- La fila **All subscriptions** está presente cuando existe al menos una lista de suscripción y muestra el número de todos los suscriptores.
- Cada otra fila muestra el nombre de la suscripción, el número de **Subscribers** y las acciones de la lista.

Cada fila de lista ofrece estas acciones:

- El botón de lápiz abre el formulario **Edit newsletter subscription**.
- El botón de ojo alterna la lista entre activa y no activa. Un ojo verde significa activa; un ojo de color de advertencia significa inactiva.
- El botón de papelera elimina la lista.

:::note
El estado activo de una lista controla si los visitantes pueden elegirla en el formulario de suscripción a newsletter del sitio web.
:::

:::note
Un número de newsletter se envía solo a las suscripciones seleccionadas en su campo **Subscription**. **All subscriptions** envía a cada suscriptor verificado.
:::

## Crear una lista de suscripción {/* #create-a-subscription-list */}

1. Abre **Communication** y elige **Newsletter subscriptions**.
2. Haz clic en **Create new mailing list**.
3. Se abre el formulario **Add newsletter subscription**. Introduce **Name**.
4. Introduce **Info** para la descripción de la lista mostrada a los suscriptores.
5. Haz clic en **Add newsletter subscription** para almacenar la lista, o en **Cancel** para volver a la vista general sin guardar.

## Editar una lista de suscripción {/* #edit-a-subscription-list */}

1. Haz clic en el botón de lápiz de una lista o en el nombre de la lista. Se abre el formulario **Edit newsletter subscription**.
2. Cambia **Name** o **Info**.
3. Haz clic en **Save subscription**.

## Eliminar una lista de suscripción {/* #delete-a-subscription-list */}

1. Haz clic en el botón de papelera de una lista que no tiene suscriptores.
2. Confirma la pregunta **Delete mailing list**.

Una lista que aún tiene suscriptores no se puede eliminar. Su botón de papelera está deshabilitado y muestra la indicación **Mailing list cannot be deleted because subscribers exist**. Quita los suscriptores de la lista o elimina primero los suscriptores.

## Pasos siguientes {/* #next-steps */}

- Escribe y envía un número: [Newsletter](01-newsletter.md).
- Gestiona los destinatarios de una lista: [Suscriptores de newsletter](02-subscribers.md).
- Añade el formulario de suscripción a una página: [Parte de contenido Newsletter](../content-parts/27-newsletter-cp.md).
