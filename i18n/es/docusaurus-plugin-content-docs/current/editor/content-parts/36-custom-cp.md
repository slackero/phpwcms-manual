---
title: Custom CP
description: Muestra filas de datos estructurados usando campos y layouts definidos en Custom Content Parts.
sidebar_position: 36
---

# Custom CP

Usa la parte de contenido **Custom CP** para mostrar registros de datos basados en una definición del área de administración **Custom Content Parts**. Un administrador define los campos, el modo y el layout; los editores rellenan los valores para cada artículo.

![Ajustes de Custom CP en el editor de artículos](/img/manual/es/custom-cp/01-editor.webp)

## Añadir esta parte de contenido {/* #add-this-content-part */}

1. Abre **Artículos** en el menú principal y elige **Centro de artículos**.
2. Despliega el nivel y haz clic en el botón de lápiz de la fila del artículo.
3. Elige el tipo de contenido en la lista desplegable y haz clic en **Añadir nueva parte de contenido**.
4. Rellena el formulario y haz clic en **Guardar & cerrar**.

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Template | Layout para esta parte de contenido personalizada. Las plantillas de la misma definición aparecen primero. |
| Item | Un registro de datos. En modo **Elemento único**, el formulario muestra un registro. En modo **Repetidor (Lista)**, haz clic en **Agregar nuevo contenido** para crear más registros, arrastra el asa para reordenarlos y usa el botón de papelera para eliminar un registro. |
| Definition fields | Los campos definidos por el administrador. Cada etiqueta, tipo de campo e instrucción procede de la definición. |

### Tipos de campo {/* #field-types */}

| Campo | Finalidad |
| --- | --- |
| Text (Single line) | Texto de una línea. |
| Textarea | Texto multilínea, opcionalmente renderizado como HTML o Markdown. |
| WYSIWYG Editor | Contenido de texto enriquecido en el editor. |
| Dropdown (Select) | Selecciona una opción de un menú. |
| Radio (Option) | Selecciona una opción de botones de opción. |
| Checkbox / Toggle | Interruptor activado o desactivado. |
| Integer Number | Número entero. |
| Decimal / Float | Número con decimales. |
| Color Picker | Valor de color. |
| Date | Valor de fecha. |
| File Download | Archivo seleccionado del centro de archivos. |
| Image Picker | Imagen seleccionada del centro de archivos. |
| URL / Link | Dirección web o enlace. |

## Notas {/* #notes */}

:::note
Las definiciones se crean y editan en **Diseño → Custom Content Parts**. Los administradores construyen allí los campos y modos y diseñan la plantilla de salida. Consulta [Crea y diseña partes de contenido personalizadas](../../administrator/custom-content-parts/01-build-and-design.md).
:::

:::note
**Elemento único** muestra un registro con todos los campos. **Repetidor (Lista)** muestra uno o más registros en una lista ordenable.
:::

:::note
El formulario muestra solo los campos definidos para la parte de contenido personalizada seleccionada. Las etiquetas e instrucciones de campo proceden de la definición.
:::

:::note
Los campos de texto se pueden renderizar como texto plano, HTML, Markdown o WYSIWYG según la definición del campo. Usa el campo tal como lo configuró el administrador.
:::

:::note
Los valores pueden usar etiquetas de idioma `@@...@@`. phpwcms sustituye cada etiqueta por la traducción para el idioma del visitante.
:::

:::note
Selecciona **Plantilla** para usar un layout preparado para esta definición. El layout predeterminado se aplica cuando no se selecciona ninguna plantilla.
:::

:::warning
Los cambios en una definición afectan a todas las partes de contenido que la usan.
:::

## Véase también {/* #see-also */}

- [Crea y diseña partes de contenido personalizadas](../../administrator/custom-content-parts/01-build-and-design.md)
- [FAQ](33-faq.md)
- [Receta](32-recipe.md)
- [Tabs](35-tabs.md)
- [Idiomas](../languages/01-languages.md)
