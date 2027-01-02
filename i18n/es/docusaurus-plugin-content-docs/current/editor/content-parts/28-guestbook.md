---
title: Libro de visitas/comentario
description: Recoge entradas de visitantes en un libro de visitas o lista de comentarios con captcha, inicio de sesión y subida de imágenes opcionales.
sidebar_position: 28
---

# Libro de visitas/comentario

Usa la parte de contenido **Libro de visitas/comentarios** para añadir un formulario de firma y una lista de entradas de visitantes para una página de libro de visitas o para comentarios en un artículo. Las entradas se almacenan aparte del texto del artículo, así que editar el artículo no las elimina.

![Ajustes de libro de visitas y comentarios en el editor de artículos](/img/manual/es/guestbook/01-editor.webp)

## Añadir esta parte de contenido {/* #add-this-content-part */}

1. Abre **Artículos** en el menú principal y elige **Centro de artículos**.
2. Despliega el nivel y haz clic en el botón de lápiz de la fila del artículo.
3. Elige el tipo de contenido en la lista desplegable y haz clic en **Añadir nueva parte de contenido**.
4. Rellena el formulario y haz clic en **Guardar & cerrar**.

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Template | Layout del formulario, la lista de entradas y los mensajes. |
| Alias ID | ID de otra parte de contenido Guestbook/comment cuyas entradas muestra y recoge esta parte. Déjalo vacío para un hilo independiente. |
| Listing | **Listar todas las entradas** muestra todas las entradas en una página. **Lista punteada** pagina y usa **Por página** para el número de entradas por página. |
| Show for users logged in only | Los visitantes que no han iniciado sesión ven una indicación de inicio de sesión en lugar del formulario y la lista. |
| Post for users logged in only | La lista sigue siendo pública. Los visitantes que no han iniciado sesión ven una indicación de inicio de sesión en lugar del formulario. |
| Image upload | Permite una imagen con cada entrada. Define el límite **Tamaño de archivo** para las subidas. |
| Sorting | **Date/time Descending** muestra primero las entradas más recientes. **Date/time Ascending** muestra primero las más antiguas. |
| Verification | Activa el captcha. **Longitud del código captcha** define el número de caracteres del código. |
| URL | **Activar validación remota de URL** comprueba una dirección web publicada antes de aceptar la entrada. |
| Banned words | Palabras filtradas de las entradas, separadas por espacios. |
| Flooding | Tiempo mínimo en segundos entre dos publicaciones. **Establecer cookie** también establece una cookie para la comprobación. |
| Notify by email | Envía un aviso por cada entrada nueva a la dirección de correo que introduzcas. |
| Edit | Abre la lista de entradas existentes para que puedas editarlas o enviarlas a la papelera. |

## Notas {/* #notes */}

:::note
Las entradas se almacenan por separado del artículo. Las ediciones del artículo no las eliminan.
:::

:::note
Las opciones solo para usuarios con sesión usan el estado de inicio de sesión del frontend del visitante. El sitio necesita una parte de contenido Frontend login para que los visitantes inicien sesión.
:::

:::note
Las notificaciones por correo usan un mensaje predeterminado a menos que haya un mensaje de notificación personalizado instalado.
:::

:::note
El formulario de entrada permite a los visitantes mostrar su dirección de correo, ocultarla o mostrar una dirección ofuscada.
:::

:::note
El valor **Por página** solo se aplica cuando **Listado** está definido en **Lista punteada**.
:::

:::note
Las entradas se ordenan por su fecha y hora de creación.
:::

:::note
La lista **Palabras prohibidas** filtra las entradas nuevas y existentes.
:::

:::note
Con **Subida de imagen** activado, los visitantes pueden adjuntar una imagen en formato JPG, GIF o PNG.
:::

:::tip
Usa el mismo **ID de alias** en varias partes de contenido para compartir un hilo de entradas.
:::

:::warning
Marca una entrada como papelera en el área **Editar** para ocultarla de la lista.
:::

:::warning
Los mensajes que contienen marcado de enlace se tratan como spam y se ocultan de la lista.
:::

## Véase también {/* #see-also */}

- [Inicio de sesión del frontend](34-frontend-login.md)
- [Formulario](25-form.md)
- [Newsletter](27-newsletter-cp.md)
