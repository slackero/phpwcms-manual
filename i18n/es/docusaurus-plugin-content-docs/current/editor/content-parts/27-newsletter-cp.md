---
title: Newsletter
description: Permite a los visitantes suscribirse a listas de newsletter con un correo de confirmación de doble opt-in.
sidebar_position: 27
---

# Newsletter

Usa la parte de contenido **Boletín** para añadir un formulario de suscripción. Los visitantes introducen su dirección de correo y nombre opcional, eligen una o más listas y confirman la suscripción mediante un correo de verificación; el módulo de newsletter usa las direcciones confirmadas para enviar.

![Ajustes del formulario de suscripción a newsletter en el editor de artículos](/img/manual/es/newsletter-cp/01-editor.webp)

## Añadir esta parte de contenido {/* #add-this-content-part */}

1. Abre **Artículos** en el menú principal y elige **Centro de artículos**.
2. Despliega el nivel y haz clic en el botón de lápiz de la fila del artículo.
3. Elige el tipo de contenido en la lista desplegable y haz clic en **Añadir nueva parte de contenido**.
4. Rellena el formulario y haz clic en **Guardar & cerrar**.

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Subscription | Listas ofrecidas en el formulario. Mueve listas de la columna derecha a la izquierda. Selecciona **Todas las suscripciones** para ofrecer todas las listas. |
| Label email | Etiqueta para la entrada de correo. |
| Table align | Alineación del formulario: **Estándar**, **Izquierda**, **Centro** o **Derecha**. |
| Label name | Etiqueta para la entrada de nombre opcional. |
| Button text | Texto del botón de envío. |
| Label subscr. | Leyenda encima de las casillas de las listas. |
| All subscr. | Etiqueta de la casilla de todas las suscripciones. |
| Info text | Párrafo encima del formulario. |
| Success text | Mensaje mostrado tras un envío válido. `{NEWSLETTER_EMAIL}` se sustituye por la dirección del suscriptor. |
| URL 1 | Página que se abre después de que el suscriptor confirme la dirección. |
| URL 2 | Página que se abre después de que el suscriptor elimine la dirección. |
| ReCAPTCHA | Protección contra bots: **Desactivado**, **ReCAPTCHA invisible** o **ReCAPTCHA v2**. |
| Settings | Clave del sitio, clave secreta y opciones de visualización para el tipo de reCAPTCHA seleccionado. |
| Regist.email | Correo de verificación para suscriptores nuevos. |
| Logoff.email | Correo para suscriptores existentes que actualizan su dirección. |
| Change.email | Correo de verificación para direcciones cambiadas. Usa el correo de registro cuando está vacío. |

## Notas {/* #notes */}

:::note
Los textos de correo aceptan `{NEWSLETTER_NAME}`, `{NEWSLETTER_EMAIL}`, `{NEWSLETTER_VERIFY}`, `{NEWSLETTER_DELETE}`, `{IP}` y `{DATE:m/d/Y}`. Usa `[SUBJECT]...[/SUBJECT]` para definir el asunto del correo.
:::

:::note
Deja vacío un campo de correo para usar el mensaje de verificación integrado.
:::

:::note
Las etiquetas y el texto del botón aceptan etiquetas de idioma `@@...@@`. Por ejemplo, `@@Subscribe@@` usa la traducción para el idioma del visitante.
:::

:::note
Cuando ofreces exactamente una lista, los visitantes no ven ninguna casilla. El formulario los suscribe a esa lista.
:::

:::note
Los visitantes deben confirmar la dirección mediante el correo antes de que la dirección cuente como verificada.
:::

:::note
Si **URL 1** o **URL 2** están vacías, el suscriptor permanece en la página de confirmación después de la acción.
:::

:::note
Los estilos del formulario siguen la plantilla activa del sitio. La opción de alineación se aplica donde la plantilla la admite.
:::

:::warning
Un suscriptor que cambia una dirección existente debe confirmar de nuevo las listas.
:::

## Véase también {/* #see-also */}

- [Suscripciones a newsletter](../messaging/03-subscriptions.md)
- [Newsletter](../messaging/01-newsletter.md)
- [Idiomas](../languages/01-languages.md)
- [Módulo Newsletter](../modules/06-newsletter.md)
