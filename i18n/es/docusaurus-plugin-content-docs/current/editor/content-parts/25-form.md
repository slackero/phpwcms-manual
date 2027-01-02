---
title: Formulario
description: Crea un formulario con campos configurables y envía por correo o almacena los valores enviados.
sidebar_position: 25
---

# Formulario

Usa la parte de contenido **Form** para crear un formulario con campos configurables. phpwcms comprueba la entrada, envía los valores por correo a uno o más destinatarios y puede almacenar cada envío para descargarlo.

![Formulario de la parte de contenido Form](/img/manual/es/form/01-editor.webp)

## Añadir esta parte de contenido {/* #add-this-content-part */}

1. Abre **Articles** en el menú principal y elige **Article center**.
2. Despliega el nivel y haz clic en el botón de lápiz de la fila del artículo.
3. Elige el tipo de contenido en la lista desplegable y haz clic en **Add new content part**.
4. Rellena el formulario y haz clic en **Save & close**.

## Campos {/* #fields */}

El formulario tiene cinco pestañas.

### Recipient & New message {/* #recipient--new-message */}

| Campo | Finalidad |
| --- | --- |
| Subject | Línea de asunto del correo. Añade un campo del formulario para poner su valor en el asunto. Déjalo vacío para usar el asunto predeterminado. |
| Recipient | Dirección o direcciones de correo, separadas por `;`, o un campo de formulario Email cuyo valor se convierte en el destinatario. |
| From email | Dirección usada como remitente: una dirección, la dirección del sistema o un campo de formulario Email. |
| From name | Nombre usado como remitente: tu texto, el nombre del sistema o un campo del formulario. |
| Copy to | Envía también una copia. Elige un campo del formulario que recibe la copia o introduce direcciones fijas separadas por `;`. Un campo **Checkbox (email copy on/off)** permite al visitante rechazar la copia. |
| Email of recipient must be different from sender | Rechaza el envío cuando la dirección de copia es igual a una dirección de destinatario. |

### Texts {/* #texts */}

| Campo | Finalidad |
| --- | --- |
| Startup text (Default) | Texto mostrado encima del formulario hasta que se envía. Elige Text o HTML. |
| On success | Mensaje mostrado tras un envío válido, o un destino de redirección. Elige Text, HTML o Redirect. |
| On error | Mensaje mostrado tras una comprobación fallida, o un destino de redirección. Elige Text, HTML o Redirect. |

### Form {/* #form */}

| Campo | Finalidad |
| --- | --- |
| Alignment | Layout de las etiquetas: etiquetas a la izquierda en filas de tabla, etiquetas encima de los campos, el layout moderno o un layout HTML personalizado. |
| Form class | Clase CSS opcional para el formulario. |
| Label wrap | Caracteres que envuelven el texto de la etiqueta. |
| Required mark | Carácter mostrado junto a los campos obligatorios. |
| Error class | Clase CSS para los mensajes de error de campo. |
| Novalidate | Desactiva las comprobaciones integradas del formulario del navegador. |
| PHP validation | Nombre de una función de validación personalizada. |
| Form fields | Tus campos. Usa **Add Field** para añadir una tarjeta de campo y **Expand all** o **Collapse all** para abrir o cerrar todas las tarjetas. |

Cada tarjeta de campo tiene **Type**, **Name**, **Label**, ajustes de tamaño y máximo, **Required**, **Delete**, **Value**, **Placeholder**, **Error text**, **CSS class**, **CSS style** y un asa de ordenación.

Los tipos de campo disponibles son **Text (single-line)**, **Email**, **Telephone**, **URL (web address)**, **Number**, **Date**, **Time**, **Color picker**, **Range slider**, **Text (multi-line)**, **Text (spezial)**, **Hidden**, **Password**, **Select email menu**, **Select menu**, **Select country menu**, **List menu**, **Newsletter**, **Checkbox**, **Checkbox (email copy on/off)**, **Radio button**, **File**, **ReCAPTCHA**, **Invisible reCAPTCHA**, **Captcha code**, **Captcha image**, **Math spam protect**, **Send button**, **Reset button**, **Break** y **Break text**.

Para campos de menú, casilla, botón de opción y lista, introduce una opción por línea como `label-|-value`. El valor es opcional y por defecto es la etiqueta.

### Template {/* #template */}

| Campo | Finalidad |
| --- | --- |
| Custom HTML | Layout completo para el modo de alineación **Custom**. El menú de marcadores de posición inserta las etiquetas `{Field}`, `{ERROR:Field}` y `{LABEL:Field}`. |
| Recipient template | Cuerpo del correo para el destinatario. Elige Text o HTML. |
| Copy template | Cuerpo del correo de copia. Marca la casilla para reutilizar el correo del destinatario. |

### Result {/* #result */}

| Campo | Finalidad |
| --- | --- |
| Save form results | Almacena cada envío correcto para que puedas descargarlo. |
| Save user profile data | Muestra el selector **Save to field** en los campos y guarda valores en perfiles de usuario del frontend. |
| Disable form tracking | Omite el token de seguimiento del formulario. Recomendado para formularios de enviar a un amigo. |
| Download | Descarga todos los envíos almacenados de este formulario. El botón muestra el número de filas almacenadas. |
| Delete all results of this form | Elimina todos los envíos almacenados. Solo administradores. |
| Allow download / API key | Permite un enlace público de descarga con la clave de API. |

## Notas {/* #notes */}

:::note
Los campos obligatorios muestran la marca de obligatorio y deben rellenarse. Las direcciones de correo no válidas se rechazan.
:::

:::note
Los campos de subida aceptan archivos hasta el tamaño dado y los almacenan de forma privada. El correo enlaza al archivo en lugar de adjuntarlo, a menos que elijas adjuntarlo.
:::

:::note
Los campos Captcha, **Math spam protect** y los campos reCAPTCHA están permitidos una vez por formulario cada uno.
:::

:::note
En el texto **On success** puedes insertar el valor de cualquier campo del formulario con `{Field}`, la dirección anonimizada del visitante con `{REMOTE_IP}` y un bloque de dirección de copia con `[EMAIL_COPY]…[/EMAIL_COPY]`. Los marcadores de posición desconocidos se eliminan. El texto **On error** no sustituye los valores de los campos del formulario.
:::

:::note
En los cuerpos de correo **Recipient template** y **Copy template** puedes insertar el valor de cualquier campo del formulario con `{Field}`, la dirección anonimizada del visitante con `{REMOTE_IP}`, la dirección de la página con `{FORM_URL}` y la fecha con `{DATE:format}`. Los marcadores de posición desconocidos se eliminan.
:::

:::note
En el layout HTML personalizado, las etiquetas `{Field}`, `{LABEL:Field}` y `{ERROR:Field}` insertan un control de campo, su etiqueta y su texto de error. Los bloques entre `[IF_ERROR:Field]` y `[/IF_ERROR]` se muestran solo cuando ese campo falla la comprobación; usa `[ELSE_ERROR:Field]` y `[/ELSE_ERROR]` para el caso correcto.
:::

:::tip
Añade un campo **Send button** al final del formulario para que los visitantes puedan enviarlo.
:::

:::tip
Con **Save form results** activado, usa **Download** en la pestaña **Result** para exportar los envíos almacenados.
:::

:::tip
**Allow download** crea un enlace público con la clave de API. Usa **Reset** para crear una clave nueva y después copia el enlace.
:::

## Véase también {/* #see-also */}

- [Generador de formularios de correo [antiguo]](26-email-form-old.md)
- [Newsletter](27-newsletter-cp.md)
- [E-card](24-ecard.md)
