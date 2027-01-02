---
title: Newsletter
description: Crea números de newsletter, gestiona listas de suscripción y suscriptores, y envía newsletters desde el navegador.
sidebar_position: 6
---

# Newsletter

Las herramientas de newsletter forman parte del núcleo de phpwcms y están en **Mensajes** en el menú principal, no en **Módulos**. Las páginas de newsletter requieren derechos de superadministrador. El menú **Mensajes** también requiere permisos de newsletter en tu grupo de usuarios.

- [Newsletter](../messaging/01-newsletter.md): crea números, rellena contenido y envíalos.
- [Suscriptores de newsletter](../messaging/02-subscribers.md): consulta, filtra, importa, exporta y verifica direcciones.
- [Suscripciones a newsletter](../messaging/03-subscriptions.md): crea y gestiona listas de suscripción.

## Datos clave {/* #key-facts */}

- Introduce marcadores de posición como `###RECIPIENT_NAME###` en el campo **Contenido del boletín HTML** o **Contenido del boletín de TEXTO** del formulario del número. Haz clic en una insignia de marcador de posición para insertarla en el último campo enfocado.
- Activa **Boletín activo** y guarda el número para crear la cola. La vista de envío se abre desde el icono de avión de papel de la fila de la vista general. El icono aparece para un número activo que tiene cola.
- Cuando el número tiene un cuerpo **Contenido del boletín de TEXTO**, el mailer lo usa como alternativa de texto plano. Sin cuerpo de texto, el mailer convierte el contenido HTML a texto plano.

:::note
El formulario del número no tiene botón de envío ni casilla de guardar como duplicado. Las acciones de fila de la vista general son editar (lápiz), duplicar (copiar) y eliminar (papelera).
:::

:::note
Una entrada de la cola tiene uno de cuatro estados: no enviada, enviada, error o restablecida (nunca enviada). Un envío selecciona solo entradas no enviadas. Los destinatarios fallidos con estado de error no se reintentan en el siguiente envío.
:::

:::warning
Reactivar el número restablece las entradas antiguas no enviadas y reconstruye la cola.
:::

## Véase también {/* #see-also */}

- Crea y envía un número: [Newsletter](../messaging/01-newsletter.md).
- Gestiona los destinatarios: [Suscriptores de newsletter](../messaging/02-subscribers.md).
- Gestiona las listas: [Suscripciones a newsletter](../messaging/03-subscriptions.md).
- Añade el formulario de suscripción a una página: [Parte de contenido Newsletter](../content-parts/27-newsletter-cp.md).
