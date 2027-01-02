---
title: Plantillas de correo electrónico
description: Edita los asuntos, el contenido HTML y el contenido de texto plano de los correos transaccionales de phpwcms, usa marcadores de posición, restablece los valores predeterminados y envía mensajes de prueba.
sidebar_position: 1
---

# Plantillas de correo electrónico

phpwcms envía correos transaccionales como restablecimientos de contraseña, notificaciones de cuenta y alertas de seguridad. **Administración → Plantillas de correo** (plantillas de correo electrónico) enumera cada correo del sistema por idioma y permite sobrescribir el asunto, el contenido HTML y el texto plano alternativo.

![La lista de Email Templates con filas de plantilla, asunto y estado](/img/manual/es/email-templates/01-list.webp)

## Antes de empezar {/* #before-you-start */}

- Has iniciado sesión con una cuenta que tiene el permiso **Plantillas de correo**. Consulta [Usuarios y grupos de usuarios](../users-usergroups/01-users-and-usergroups.md).
- El transporte de correo funciona. La tarjeta **Enviar correo de prueba** envía mediante los ajustes de correo guardados en **Sistema → Configuración**, grupo **Correo electrónico**.

## Página de lista {/* #list-page */}

Usa la lista desplegable **Idioma** sobre la lista para elegir el idioma cuyas plantillas editas. Cada plantilla aparece con su nombre, clave, asunto y una insignia de estado:

| Estado | Significado |
| --- | --- |
| **Estándar** | No hay ninguna versión personalizada almacenada. Se usa el contenido incluido |
| **Personalizada** | Hay una versión personalizada almacenada y habilitada |
| **Inactivo** | Hay una versión personalizada almacenada pero deshabilitada. Se usa el contenido incluido |

## Plantillas {/* #templates */}

| Plantilla | Se envía cuando |
| --- | --- |
| Password Reset Request | Un usuario solicita un enlace para restablecer la contraseña en la página de inicio de sesión |
| New User Account Welcome | Un administrador crea una cuenta de usuario y envía los datos de la cuenta |
| User Account Updated | Un administrador actualiza una cuenta de usuario y envía los datos modificados |
| Account Deactivation Notification | Un administrador desactiva una cuenta de usuario |
| Password Changed Confirmation | Un usuario cambia o restablece la contraseña |
| Email Address Changed Notification | Se envía a la dirección anterior cuando cambia el correo de la cuenta |
| Security Alert (Failed Login Attempts) | Se detectan intentos repetidos de inicio de sesión fallidos en una cuenta |
| Master Email Layout (HTML Shell) | Envuelve cada correo transaccional; contiene el documento adaptable, la cabecera, el contenedor de contenido y el pie |
| Email Header Component | Se renderiza en el layout maestro en `{HEADER}` |
| Email Footer Component | Se renderiza en el layout maestro en `{FOOTER}` |

## Editar una plantilla {/* #edit-a-template */}

![Edición de la plantilla Password Reset Request con marcadores de posición y la pestaña HTML](/img/manual/es/email-templates/02-edit.webp)

1. Haz clic en el botón de lápiz de una fila de plantilla.
2. Cambia el **Asunto** (asunto).
3. Edita la pestaña **HTML Content**. El marcado HTML se envuelve automáticamente en el layout maestro, por lo que la plantilla contiene solo el cuerpo del mensaje.
4. Opcional: edita la pestaña **Plain Text Content**. Contiene el texto plano alternativo para clientes que no muestran HTML.
5. Mantén **Activo** activado (etiqueta: **Usar esta versión personalizada al enviar correos**) para usar la versión personalizada. Desactívalo para conservar la personalización almacenada pero enviar la versión incluida.
6. Haz clic en **Guardar** para permanecer en el formulario o en **Guardar & cerrar** para volver a la lista. **Volver al resumen** vuelve a la lista sin guardar.

Empieza desde la versión incluida: haz clic en **Restablecer valores por defecto** en el formulario de edición para eliminar la copia personalizada de este idioma y plantilla. La lista vuelve a mostrar esa plantilla como **Estándar**.

:::note
La plantilla **Master Email Layout** contiene el documento HTML completo. Conserva `{CONTENT}` para el mensaje interior, `{HEADER}` y `{FOOTER}` para los bloques de marca y `{TITLE}` para el titular. Las plantillas de cabecera y pie se renderizan en esos dos bloques.
:::

:::warning
Una plantilla personalizada se almacena por plantilla e idioma. Cambiar el idioma en la lista desplegable cambia a las plantillas de ese idioma; los demás idiomas conservan sus propias personalizaciones.
:::

## Marcadores de posición {/* #placeholders */}

La tarjeta **Etiquetas disponibles** enumera las variables que admite esta plantilla. Haz clic en una insignia para insertarla en la posición del cursor del editor activo. phpwcms sustituye los marcadores de posición cuando se renderiza el correo.

| Marcador de posición | Valor |
| --- | --- |
| `{NAME}` | Nombre visible o nombre de usuario del destinatario |
| `{LOGIN}` | Nombre de usuario |
| `{SITE}` | Nombre de host del sitio web, por ejemplo `example.com` |
| `{SITE_URL}` | URL completa del sitio web |
| `{LOGIN_PAGE}` | URL directa a la página de inicio de sesión |
| `{ADMIN_EMAIL}` | Correo de contacto del administrador |
| `{RESET_LINK}` | URL de restablecimiento de contraseña con token seguro |
| `{EXPIRES}` | Tiempo de caducidad del enlace de restablecimiento |
| `{PASSWORD}` | Contraseña inicial o actualizada |
| `{NEW_EMAIL}`, `{OLD_EMAIL}` | Dirección de correo nueva y anterior |
| `{IP}` | Dirección IP del cliente que realiza el intento |
| `{DATE}` | Fecha y hora del intento |
| `{LOGO}` | Etiqueta de imagen del logotipo o nombre del sitio con estilo |
| `{PREHEADER}` | Fragmento de texto de vista previa oculto |
| `{HEADER}`, `{FOOTER}` | Componentes renderizados de cabecera y pie del correo |
| `{TITLE}` | Asunto o titular del correo |
| `{CONTENT}` | Contenido del cuerpo del correo específico |
| `{BUTTON}` | Marcado del botón de llamada a la acción |
| `{SIGNATURE}` | Bloque de firma de cierre |
| `{CREDENTIALS_TABLE}` | Tabla de dos filas con nombre de usuario y contraseña, creada cuando se definen `{LOGIN}` y `{PASSWORD}` |

La lista cubre los marcadores de posición que se muestran en el editor de plantillas. `{CREDENTIALS_TABLE}`, `{BUTTON}` y `{SIGNATURE}` se generan a partir de los datos del correo y no siempre aparecen como insignias en las que se pueda hacer clic.

phpwcms solo sustituye los marcadores de posición para los que tiene un valor en esa plantilla. Un marcador de posición sin valor permanece como texto plano.

:::tip
Conserva un enlace `{RESET_LINK}` o `{LOGIN_PAGE}` en los correos de cuenta que indican a los usuarios que inicien sesión. Ambos usan la URL del sitio y el nombre del script de inicio de sesión de la configuración.
:::

## Enviar un correo de prueba {/* #send-a-test-email */}

1. Abre el formulario de edición de la plantilla.
2. En la tarjeta **Enviar correo de prueba**, introduce un **Recipient Email**. El campo se rellena previamente con la dirección de la cuenta con la sesión iniciada.
3. Haz clic en **Enviar correo de prueba**.

phpwcms renderiza la plantilla con valores de ejemplo y la envía como `[TEST] <subject>` mediante el transporte de correo configurado. Para el layout maestro y los componentes de cabecera y pie, la prueba usa contenido de cuerpo de ejemplo. Comprueba Mailpit o tu bandeja de entrada para verificar el diseño y el formato antes de que los editores reciban el mensaje real.

:::note
El correo de prueba usa siempre los ajustes guardados de la plantilla. Guarda primero los cambios y después envía la prueba.
:::

## Véase también {/* #see-also */}

- [Panel de administración](../admin-panel/01-admin-panel.md)
- [Usuarios y grupos de usuarios](../users-usergroups/01-users-and-usergroups.md)
- [Consejos y solución de problemas para administradores](../../tips/administrator-tips.md)
