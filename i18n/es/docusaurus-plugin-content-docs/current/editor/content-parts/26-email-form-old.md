---
title: Generador de formularios de correo [antiguo]
description: Crea un formulario de contacto simple a partir de un bloque de texto de códigos de campo y envía los valores por correo.
sidebar_position: 26
---

# Generador de formularios de correo [antiguo]

Usa la parte de contenido **Email form generator [old]** para crear un formulario simple a partir de un bloque de texto de códigos de campo y enviar los valores enviados por correo.

:::warning
Esta parte de contenido está obsoleta. Usa [Form](25-form.md) para formularios nuevos.
:::

![Formulario de la parte de contenido Email form generator (old)](/img/manual/es/email-form-old/01-editor.webp)

## Añadir esta parte de contenido {/* #add-this-content-part */}

1. Abre **Artículos** en el menú principal y elige **Centro de artículos**.
2. Despliega el nivel y haz clic en el botón de lápiz de la fila del artículo.
3. Elige el tipo de contenido en la lista desplegable y haz clic en **Añadir nueva parte de contenido**.
4. Rellena el formulario y haz clic en **Guardar & cerrar**.

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Subject | Línea de asunto del correo. |
| Recipient | Dirección de destinatario almacenada. El correo se entrega siempre al destinatario global del formulario definido por el administrador. |
| Button text | Texto del botón de envío. Por defecto es **Send**. |
| Send as | Formato del correo: **Texto** o **HTML**. |
| Form fields | Definiciones de campo, un campo por línea, con el formato `TYPE\|name\|required\|label\|length,maxheight\|value or options\|width`. |

## Códigos de campo {/* #field-codes */}

| Código | Significado |
| --- | --- |
| `IT` | Campo de texto de una línea. |
| `IN` | Campo de texto de una línea que acepta solo números. |
| `IP` | Campo de contraseña. |
| `IH` | Campo oculto. |
| `TA` | Área de texto multilínea. |
| `SM` | Menú de selección. Separa las opciones con `#` como pares `value%text`. |
| `SL` | Lista de selección con varias opciones. |
| `IC` | Grupo de casillas. |
| `IR` | Grupo de botones de opción. |
| `SC` | Menú de selección de país. |
| `CA` | Código captcha con imagen. Siempre obligatorio. |

## Notas {/* #notes */}

:::note
Un valor `required` de `1` marca el campo como obligatorio. El campo captcha siempre es obligatorio.
:::

:::note
Las líneas que no empiezan con un código de campo conocido se ignoran.
:::

:::note
La parte de contenido usa un layout fijo sin plantillas. No tiene mensajes de error por campo, ni almacenamiento de resultados, ni doble confirmación.
:::

:::note
El correo del formulario se envía como tabla de texto plano al destinatario global del formulario configurado por el administrador.
:::

:::note
El formulario comprueba el referente, limita el número de envíos por minuto desde la misma dirección y responde a las comprobaciones fallidas con una página de error traducida.
:::

:::note
Los campos ocultos que añades manualmente pueden definir el idioma del formulario, el juego de caracteres, el nombre del destinatario, las etiquetas de error y los destinos de redirección.
:::

:::tip
Usa en su lugar la parte de contenido [Form](25-form.md) actual. Ofrece plantillas, comprobaciones de campo, almacenamiento de resultados, subidas y doble confirmación de newsletter.
:::

## Véase también {/* #see-also */}

- [Formulario](25-form.md)
- [Newsletter](27-newsletter-cp.md)
- [Libro de visitas/comentario](28-guestbook.md)
