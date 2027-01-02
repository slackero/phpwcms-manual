---
title: Encuesta
description: Ejecuta una encuesta de opción única y muestra los resultados como barras de porcentaje tras votar.
sidebar_position: 31
---

# Encuesta

Usa la parte de contenido **Encuesta** para añadir un voto de opción única. Los visitantes seleccionan una opción y la envían, después ven los resultados como barras de porcentaje; cada visitante puede votar una vez por dirección IP.

![Ajustes de encuesta en el editor de artículos](/img/manual/es/poll/01-editor.webp)

## Añadir esta parte de contenido {/* #add-this-content-part */}

1. Abre **Artículos** en el menú principal y elige **Centro de artículos**.
2. Despliega el nivel y haz clic en el botón de lápiz de la fila del artículo.
3. Elige el tipo de contenido en la lista desplegable y haz clic en **Añadir nueva parte de contenido**.
4. Rellena el formulario y haz clic en **Guardar & cerrar**.

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| CSS [class] | Clase CSS opcional para el contenedor de la encuesta. |
| Button text | Texto del botón de voto. |
| Choices | Opciones de respuesta, una por línea. Cada línea se empareja con la imagen en la misma posición. |
| Image | Imagen opcional para cada opción. Selecciona imágenes del centro de archivos y usa los botones de flecha para definir el orden. |
| Size | **Ancho máx.** y **Altura máx.** limitan las imágenes de opción en píxeles. **Clic para ampliar** define la opción de ampliación para las imágenes seleccionadas. |

### Opciones de ejemplo {/* #example-choices */}

```text
Yes
No
Not sure
```

## Notas {/* #notes */}

:::note
Las opciones son texto plano. Los saltos de línea definen el orden de las respuestas.
:::

:::note
El orden de las imágenes coincide con el orden de las opciones. La primera imagen pertenece a la primera línea de opción.
:::

:::note
Deja el campo de imagen vacío para mostrar opciones solo de texto.
:::

:::note
El resultado muestra cada opción, su imagen, un porcentaje y una barra.
:::

:::note
**Ancho máx.** limita las imágenes de opción. Deja **Altura máx.** en 0 para mantener las proporciones de la imagen.
:::

:::note
El formulario de voto y el resultado usan los mismos límites de tamaño de imagen.
:::

:::note
**Clic para ampliar** se almacena con las imágenes pero no cambia las imágenes de la encuesta en esta versión.
:::

:::note
Los visitantes ven el resultado inmediatamente después de votar. Las visitas posteriores desde la misma dirección IP muestran la tabla de resultados.
:::

:::note
La encuesta almacena solo los totales de votos. No conserva registros de votos individuales.
:::

:::warning
Cada visitante vota una vez por dirección IP. Después de votar, el formulario se sustituye por la tabla de resultados.
:::

:::warning
Cambiar el orden de las líneas de opción también cambia qué total almacenado pertenece a qué texto.
:::

## Véase también {/* #see-also */}

- [Formulario](25-form.md)
- [Libro de visitas/comentario](28-guestbook.md)
- [Inicio de sesión del frontend](34-frontend-login.md)
