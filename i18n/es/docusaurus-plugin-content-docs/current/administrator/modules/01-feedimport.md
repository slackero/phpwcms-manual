---
title: "Feed a artículo"
description: "Importa elementos de un feed RSS o Atom como artículos en un nivel de estructura."
sidebar_position: 1
---

# Feed a artículo

El módulo Feed to article importa elementos de un feed RSS o Atom como artículos. Creas una fuente de feed, eliges el nivel de estructura y las plantillas de destino, y ejecutas las importaciones solicitando la URL del disparador de importación. El módulo no programa importaciones por sí mismo.

![Listado del módulo Feed to article (resultado de búsqueda vacío)](/img/manual/es/feedimport/01-feedimport.webp)

## Antes de empezar {/* #before-you-start */}

- Una URL de feed RSS o Atom válida y accesible.
- Un nivel de estructura de destino, plantillas para los artículos importados y una carpeta de archivos para las imágenes adjuntas.

## Crear una fuente de feed {/* #create-a-feed-source */}

1. Abre **Módulos** en el menú principal y elige **Feed a artículos**.
2. Haz clic en **Añadir fuente de feed**.
3. Introduce un **Título** para la fuente de feed y la **URL de la fuente de feed**.
4. Selecciona la **Categoría** donde se colocan los artículos importados.
5. Selecciona las plantillas **Detalle del artículo** y **Listado de artículos**, la carpeta de imágenes y el autor.
6. Define el intervalo de actualización y las opciones de importación.
7. Haz clic en **Crear contenido** para guardar y seguir editando, o en **Guardar & cerrar** para volver al listado. Las fuentes de feed existentes muestran **Actualizar el contenido** en lugar de **Crear contenido**.

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Title | Nombre de la fuente de feed en el listado. |
| Feed source URL | Dirección del feed RSS o Atom. La URL debe ser válida y accesible. |
| Category | Nivel de estructura donde se crean los artículos importados. |
| Article detail | Plantilla de detalle para los artículos importados. **Estándar** usa la plantilla del conjunto de plantillas activo. |
| Article listing | Plantilla de listado para los artículos importados. **Estándar** usa la plantilla del conjunto de plantillas activo. |
| Import image to folder | Carpeta de archivos donde se almacenan las imágenes de los adjuntos del feed. |
| Image-URL replace search string | Par de búsqueda y reemplazo con el formato `search>replace` para las URL de imágenes adjuntas. |
| Enable custom update intervals | Activa la comprobación de intervalo para esta fuente de feed. |
| Update interval | Tiempo entre dos importaciones. Puedes elegir desde 1 Minute hasta 1 Month. El valor predeterminado es 4 Hours. |
| Set new articles visible by default | Muestra los artículos importados en el frontend de inmediato. Déjalo desactivado para importarlos ocultos. |
| Article owner | Usuario del backend definido como propietario de los artículos importados. |
| Fallback Author | Nombre de autor usado cuando un elemento del feed no tiene autor. El propietario del artículo se define por separado. |
| Add feed item source link | Añade al texto del artículo un enlace al elemento original del feed. |
| Source link text | Etiqueta del enlace de origen. El texto predeterminado es `@@Source@@`. |
| Import status email | Dirección de correo que recibe el registro de importación después de cada ejecución. |
| Activate | Hace que la fuente de feed participe en las importaciones. |
| Import trigger URL | URL de solo lectura que inicia la importación. Aparece después de guardar la fuente de feed. |

## Ejecutar una importación {/* #run-an-import */}

1. Abre la fuente de feed y copia la **URL de activación de importación**.
2. Solicita la URL en un navegador o apunta un programador externo a ella a intervalos regulares.
3. La importación solo se ejecuta cuando ha transcurrido el intervalo de actualización desde la última importación.
4. Añade `-now` al final de la URL del disparador para ejecutar la importación de inmediato e ignorar el intervalo.
5. Comprueba el artículo en la **Categoría** seleccionada o lee el registro en la dirección de correo definida en **Email de estado de importación**.

## Gestionar fuentes de feed {/* #manage-feed-sources */}

- Haz clic en el nombre del feed o en el botón de lápiz para editar una fuente de feed.
- Haz clic en el botón de ojo para activar o desactivar **Activar**.
- Haz clic en el botón de papelera para eliminar una fuente de feed. Confirma el mensaje para eliminarla.
- El listado muestra el **Nombre**, el **Source Host** y las acciones disponibles.

:::note
- La URL de la fuente de feed se comprueba al guardar el formulario. Las URL no válidas o inaccesibles muestran un error.
- Cada importación omite los elementos importados anteriormente. La URL del feed, el título del elemento y la fecha del elemento identifican un elemento.
- La fecha del elemento se convierte en la fecha de inicio del artículo, y el resumen del elemento se convierte en el resumen del artículo.
- El cuerpo limpio del elemento se almacena en la primera parte de contenido del artículo nuevo.
- Las imágenes adjuntas se descargan en la carpeta definida en **Importar imagen a carpeta**.
- El intervalo de actualización solo se aplica cuando **Habilitar intervalos de actualización personalizados** está activado. En caso contrario, las importaciones se ejecutan en cada solicitud a la URL del disparador.
- El acceso al módulo sigue los ajustes del grupo de módulos del editor de grupos de usuarios.
:::

:::warning
Las fuentes de feed inactivas no se importan y sus URL de disparador no hacen nada.
:::

## Véase también {/* #see-also */}

- [Registro SEO](02-seolog.md)
- [Estadísticas](03-statistic.md)
- [Parte de contenido RSS feed](../../editor/content-parts/22-rss-feed.md)
