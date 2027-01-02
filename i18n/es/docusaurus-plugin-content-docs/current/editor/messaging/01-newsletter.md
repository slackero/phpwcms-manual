---
title: Newsletter
description: Crea números de newsletter, gestiona su cola de envío y envíalos a tus suscriptores.
sidebar_position: 1
---

# Newsletter

El menú **Communication** contiene tres entradas: **Newsletter**, **Newsletter subscribers** y **Newsletter subscriptions**. Usa **Newsletter** para escribir un número, preparar sus destinatarios y enviarlo. phpwcms 2.x no ofrece mensajería interna entre usuarios del backend en este menú; las antiguas páginas Message center y New message no son accesibles. Los formularios de contacto y otros formularios del frontend envían sus datos por correo.

:::note
Solo los usuarios superadministradores pueden abrir las páginas de newsletter. El menú **Communication** también requiere permisos de newsletter en tu grupo de usuarios y muestra solo las entradas que esos permisos permiten.
:::

![Página de vista general de Newsletter con el menú Communication, lista de números vacía y botones Create new](/img/manual/es/communication-newsletter/01-newsletter.webp)

## Vista general de Newsletter {/* #newsletter-overview */}

Abre **Communication** en el menú principal y elige **Newsletter**. La tarjeta **Overview Newsletter** enumera todos los números con estas columnas:

| Columna | Significado |
| --- | --- |
| Subject | Línea de asunto de la newsletter. |
| Language | Idioma de la newsletter. |
| Start date | Fecha de publicación de la newsletter. |
| Last sending | Fecha y hora del último lote de envío. |
| Total/Queuing/Sent/Open | Número de destinatarios en total, en la cola de envío, enviados y abiertos. |

Haz clic en **Create new** para abrir un formulario de newsletter vacío. En una fila, el botón de lápiz abre **Edit newsletter**, el botón de copiar crea un **Duplicate** y el botón de papelera elimina el número. El botón de avión de papel inicia la vista de envío para un número activo que tiene cola.

## Crear una newsletter {/* #create-a-newsletter */}

1. Abre **Communication** y elige **Newsletter**.
2. Haz clic en **Create new**.
3. Rellena los campos y el contenido del número.
4. Activa **Newsletter active** para crear la cola de envío. Todos los destinatarios verificados de las suscripciones seleccionadas se añaden a la cola por bloques al guardar.
5. Haz clic en **Save & close** para almacenar la newsletter y volver a la vista general.
6. Abre la vista de envío con el botón de avión de papel para enviar el número.

:::warning
Desactivar **Newsletter active** elimina las filas no enviadas de la cola. Activar de nuevo la newsletter restablece las filas antiguas no enviadas y reconstruye la cola.
:::

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Start date | Fecha de publicación mostrada en la vista general. |
| Subject | Línea de asunto. Obligatorio. |
| From name | Nombre del remitente mostrado en el correo. |
| From email | Dirección de correo del remitente. Debe ser una dirección válida. |
| Reply email | Dirección de respuesta de la newsletter. Debe ser una dirección válida. |
| Language | Idioma de la newsletter. |
| Subscription | Listas de suscripción que reciben el número. **All subscriptions** envía a cada suscriptor verificado. |
| Template | Plantilla de newsletter opcional que envuelve el contenido. |
| HTML newletter content | Cuerpo HTML del correo, editado en el editor WYSIWYG. |
| TEXT newletter content | Cuerpo de texto plano del correo. |
| Placeholder | Haz clic en una insignia de marcador de posición para insertarla en la posición del cursor en el último campo de contenido HTML o de texto enfocado. |
| Status | Interruptor **Newsletter active**. La nota **All recipients will be taken over to sending queue** explica el efecto. |

Los marcadores de posición disponibles son `###RECIPIENT_NAME###`, `###RECIPIENT_EMAIL###`, `###VERIFY_LINK###`, `###DELETE_LINK###`, `###SITE_URL###` y `###OPENER###`. El remitente los sustituye por destinatario. `###OPENER###` inserta la imagen de seguimiento que cuenta una newsletter abierta.

:::note
El contador **Open** cuenta la imagen de seguimiento `###OPENER###`. Los destinatarios sin correo HTML reciben una versión de texto del contenido HTML.
:::

## Enviar una newsletter {/* #send-a-newsletter */}

1. Abre la vista de envío con el botón de avión de papel en la vista general de newsletter.
2. **Send newsletter** se habilita cuando introduces una dirección **Test email** válida o marcas **Yes, send newsletter to all recipients!** en la parte **Confirm sending**. No hay una acción separada de envío de prueba.
3. Introduce una dirección **Test email** y haz clic en **Send newsletter** para enviar un mensaje de prueba a esa dirección. Cuando se rellena una dirección de prueba, el botón envía solo a la dirección de prueba. Un mensaje de prueba no toca la cola de envío.
4. Para enviar a todos los destinatarios en cola, deja **Test email** vacío y marca **Yes, send newsletter to all recipients!**
5. Opcionalmente, selecciona el recuento de **Recipient** por bucle y la **Pause** en segundos entre lotes.
6. Haz clic en **Send newsletter**.
7. Mantén abierta la ventana del navegador durante el proceso de envío. La tarjeta **Send process** muestra el progreso de los lotes.

:::warning
Guarda la newsletter antes de enviarla. Los cambios no guardados no se usan para el envío.
:::

:::warning
El envío se controla desde la ventana abierta del navegador. No detengas el proceso de envío; en caso contrario, un destinatario puede recibir la newsletter más de una vez.
:::

## Pasos siguientes {/* #next-steps */}

- Gestiona los suscriptores: [Suscriptores de newsletter](02-subscribers.md).
- Agrupa destinatarios en listas: [Suscripciones a newsletter](03-subscriptions.md).
- Añade el formulario de suscripción a una página: [Parte de contenido Newsletter](../content-parts/27-newsletter-cp.md).
- Lee la descripción general del módulo: [Newsletter](../modules/06-newsletter.md).
