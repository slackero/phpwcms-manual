---
title: E-card
description: Permite a los visitantes elegir una imagen y enviarla con un mensaje personal como tarjeta electrónica por correo.
sidebar_position: 24
---

# E-card

Usa la parte de contenido **Tarjeta virtual** para mostrar un formulario de tarjeta de felicitación para elegir y enviar. Un visitante elige una imagen, introduce los datos del remitente y del destinatario y un mensaje opcional, y el sitio envía la tarjeta al destinatario por correo.

![Formulario de la parte de contenido E-card](/img/manual/es/ecard/01-editor.webp)

## Añadir esta parte de contenido {/* #add-this-content-part */}

1. Abre **Artículos** en el menú principal y elige **Centro de artículos**.
2. Despliega el nivel y haz clic en el botón de lápiz de la fila del artículo.
3. Elige el tipo de contenido en la lista desplegable y haz clic en **Añadir nueva parte de contenido**.
4. Rellena el formulario y haz clic en **Guardar & cerrar**.

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Subject | Línea de asunto del correo de la e-card. Déjala vacía para usar el pie de foto de la imagen. |
| Selector | Cómo elige una tarjeta el visitante: **Botón de opción** muestra un botón de opción debajo de cada imagen; **Funcionalidad JavaScript** usa tu código de hover y clic en el pie de foto. |
| onMouseOver | Código que se ejecuta cuando el visitante apunta a un pie de foto de tarjeta. Solo se usa en modo JavaScript. |
| onClick | Código que se ejecuta cuando el visitante hace clic en un pie de foto de tarjeta. Solo se usa en modo JavaScript. |
| onMouseOut | Código que se ejecuta cuando el visitante sale de un pie de foto de tarjeta. Solo se usa en modo JavaScript. |
| Image | Imágenes ofrecidas como tarjetas. Selecciónalas en el explorador de imágenes y ordénalas con **Desplazar hacia arriba** y **Desplazar hacia abajo**. |
| Alignment | Alineación del selector de tarjetas: **Izquierdo (default)**, **Centro** o **Derecha**. |
| Size | Tamaño de imagen de la tarjeta. Define **Ancho máx.** y **Altura máx.** en píxeles. Deja un valor en 0 para mantener la imagen proporcional. |
| Column | Número de imágenes de tarjeta por fila, de 1 a 25. |
| Image space | Espacio horizontal entre imágenes de tarjeta en píxeles. |
| Click enlarge | Se almacena con la parte de contenido, pero el renderizador de e-card no lo usa; la opción no tiene efecto. |
| Title/e-card | Una línea de pie de foto por imagen, en el mismo orden que las imágenes. Una línea que empieza por `~` se usa solo como pie de foto y la imagen no se ofrece como tarjeta. Añade una segunda parte tras `\|` para conservar la primera línea en la lista del selector. |
| Form tmpl | Layout HTML del formulario. |
| Sent tmpl | Layout HTML del mensaje mostrado tras un envío correcto. |
| Mail tmpl | Layout HTML del correo que recibe el destinatario. Déjalo vacío para usar el layout integrado. |

## Configurar la e-card {/* #configure-the-e-card */}

1. Opcional: introduce el **Asunto** del correo. Déjalo vacío para usar el pie de foto de la imagen como asunto.
2. Elige el **Selector**: **Botón de opción** o **Funcionalidad JavaScript**. Rellena **onMouseOver**, **onClick** y **onMouseOut** solo para el modo JavaScript.
3. Selecciona las imágenes de tarjeta con el explorador de imágenes y ordénalas con **Desplazar hacia arriba** y **Desplazar hacia abajo**.
4. Define **Alineación**, **Tamaño** (**Ancho máx.** y **Altura máx.**), **Columna** e **Espacio de imagen**.
5. **Clic para ampliar** no tiene efecto en las e-cards; déjalo desactivado.
6. Introduce una línea de pie de foto por imagen en **Título/e-card**. Una línea que empieza por `~` se muestra solo como pie de foto y no se ofrece como tarjeta.
7. Opcional: edita los layouts **Plantilla de formulario**, **Plantilla de enviado** y **Plantilla de correo**.
8. Haz clic en **Guardar & cerrar**.

## Notas {/* #notes */}

:::note
Un envío correcto muestra el texto de confirmación y envía la tarjeta por correo de inmediato. Nada se almacena en el backend.
:::

:::note
Los layouts del formulario, la confirmación y el correo usan marcadores de posición como `###ECARD_CHOOSER###`, `###ECARD_TITLE###`, `###ECARD_IMAGE###`, `###SENDER_NAME###`, `###SENDER_EMAIL###`, `###SENDER_MESSAGE###`, `###RECIPIENT_NAME###`, `###RECIPIENT_EMAIL###` y `###ECARD_SUBJECT###`. La lista del selector reemplaza `###ECARD_CHOOSER###`; se añade automáticamente una etiqueta de formulario alrededor de tu layout, así que omite las etiquetas `<form>`.
:::

:::note
La tarjeta se envía con los ajustes de correo del sitio.
:::

:::warning
El visitante debe introducir direcciones de correo válidas del remitente y del destinatario. Cuando falta una dirección o no es válida, el formulario muestra un error y conserva los valores introducidos.
:::

## Véase también {/* #see-also */}

- [Formulario](25-form.md)
- [Imágenes](09-images.md)
- [Centro de archivos](../files-images/01-file-center.md)
