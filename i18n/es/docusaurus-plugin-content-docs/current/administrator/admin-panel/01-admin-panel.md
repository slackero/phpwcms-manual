---
title: Panel de administración
description: Usa los menús Admin y System para gestionar usuarios, configuración y tareas de mantenimiento en el backend de phpwcms.
sidebar_position: 1
---

# Panel de administración

El panel de administración es el área de administración del backend de phpwcms. Está dividido en menús. El menú **Administración** contiene las páginas de administración de usuarios y contenido. El menú **Diseño** contiene las páginas de layout de página y plantillas. El menú **Sistema** contiene las acciones de mantenimiento y el editor de configuración.

Cada entrada del menú aparece solo cuando tu cuenta tiene el permiso correspondiente. El menú **Sistema** solo es visible para superadministradores.

![La página Configuration en System con grupos de ajustes y parámetros faltantes](/img/manual/es/admin-panel/01-configuration.webp)

## Menú Admin {/* #admin-menu */}
| Entrada | Finalidad |
| --- | --- |
| Email Templates | Editar asuntos, textos y marcadores de posición de los correos electrónicos transaccionales. |
| User administration | Crear, editar, activar y eliminar cuentas de usuario del backend y del frontend. |
| User groups | Gestionar grupos y sus miembros o permisos. |
| Pictures Alias | Generar alias de archivo para imágenes. |
| File categories | Gestionar categorías de archivos y claves de categoría. |
| Alias | Reconstruir alias de estructura y de artículos. |
| Link & Redirect | Gestionar entradas de enlaces y redirecciones, y redirecciones 404. |

El menú **Diseño** ofrece Page layout, Templates, Template Translations y Custom Content Parts.

## Menú System {/* #system-menu */}
El menú **Sistema** contiene estas entradas:

| Entrada | Acción |
| --- | --- |
| Flush image cache | Elimina cada tamaño de imagen generado en la caché de imágenes. Las imágenes de origen no se tocan. |
| Remove delete files | Mueve los archivos marcados como eliminados a la carpeta de eliminación o los borra, según el ajuste de almacenamiento. |
| System Update | Busca una versión nueva y ejecuta la actualización. Consulta [Actualizaciones](../updates/01-updates.md). |
| Security Check | Analiza los directorios de almacenamiento, los archivos deny y las reglas del servidor, y muestra los hallazgos como OK, Warning o Problem. |
| Configuration | Compara la configuración con el valor predeterminado incluido y edita los valores. |
| phpinfo() | Muestra la versión de PHP, las extensiones cargadas y los valores del entorno en modo de solo lectura. |

Usa **Reparar los hallazgos seguros** en la página Security Check para crear los directorios privados y los archivos deny que falten. Nunca elimina ni mueve datos de usuario.

## Configuración {/* #configuration */}
**Sistema → Configuración** muestra la configuración actual junto al valor predeterminado incluido. La página informa de los cambios antes de escribirlos, comprueba la sintaxis y guarda una copia de seguridad de cada escritura.

### Editar un valor {/* #edit-a-value */}
1. Abre **Sistema → Configuración**.
2. Despliega el grupo de ajustes que contiene el valor.
3. Cambia el campo o alterna el interruptor.
4. Haz clic en **Guardar valores**.

La página rechaza el guardado cuando otra persona ha cambiado la configuración desde que la abriste. Recarga la página, vuelve a comprobar la comparación y envía otra vez.

### Comparación de ajustes {/* #settings-comparison */}
| Sección | Acción |
| --- | --- |
| Missing parameters | Enumera los ajustes presentes en la configuración predeterminada pero no en la tuya. Haz clic en **Añadir a conf.inc.php** para insertarlos. |
| No longer in the default file | Enumera los ajustes presentes solo en tu configuración. Selecciona entradas y haz clic en **Eliminar seleccionados**. |
| Values | Muestra todos los ajustes editables en grupos plegables. Haz clic en **Guardar valores** para escribir los cambios. |

### Grupos de ajustes {/* #setting-groups */}
| Grupo | Ajustes típicos |
| --- | --- |
| Database | Valores de conexión a la base de datos. Protegidos frente a edición. |
| Site | Nombre del sitio, dominio e interruptores a nivel de sitio. |
| Paths | Raíz del documento, almacenamiento de archivos, directorio de plantillas y ruta de almacenamiento. |
| Content | Valores predeterminados de contenido e interruptores de manejo de contenido. |
| URLs & aliases | Reescritura de URL, reglas de alias y redirecciones. Consulta [Ajustes SEO](../seo-settings/01-seo-settings.md). |
| Language & charset | Idioma del frontend y juego de caracteres. |
| Images & media | Motor gráfico, calidad, WebP, carga diferida y extensiones multimedia. Consulta [Procesamiento de imágenes](../image-processing/01-image-processing.md). |
| Editor | Editor WYSIWYG y opciones del editor. |
| Cache | Tiempo de espera de la caché e interruptores de la caché heredada. Consulta [Caché y rendimiento](../cache-performance/01-cache-performance.md). |
| Security & sessions | Opciones de sesión y seguridad. |
| Content defaults | Plantillas predeterminadas y ajustes de contenido. |
| Output & rendering | Modo de salida e interruptores de renderizado. |
| Backend | Opciones de visualización e idioma del backend. |
| Email | Transporte de correo y direcciones de correo. |
| Backend dashboard support/contact | Datos de soporte y contacto para el panel del backend. |
| Other settings | Resto de ajustes de nivel superior. |
| White Label Branding | Clave de licencia y ajustes de marca. Consulta [Whitelabel](../whitelabel/01-whitelabel.md). |

:::warning
- Los ajustes de la base de datos, el inicio de sesión de administrador y las claves protegidas no se pueden editar, alternar ni eliminar en esta página.
- Un directorio de copias de seguridad ausente o no escribible detiene el guardado. Consulta el mensaje en la parte superior de la página.
:::

:::note
- Los campos secretos están vacíos al cargar la página. Deja un campo secreto en blanco para conservar el valor almacenado.
- Selecciona **Eliminar licencia** y guarda para eliminar la clave de licencia whitelabel almacenada.
- La sección **Enviar correo de prueba** envía un mensaje de prueba mediante los ajustes de correo guardados. Se aplica una breve espera entre envíos de prueba.
- **Vaciar caché de imágenes** y **Mover archivos marcados para eliminar** piden confirmación antes de ejecutarse.
:::

:::tip
Después de cambiar los ajustes de imágenes, vacía la caché de imágenes para que las imágenes generadas se creen de nuevo con los nuevos valores.
:::

## Véase también {/* #see-also */}
- [Usuarios y grupos de usuarios](../users-usergroups/01-users-and-usergroups.md)
- [Actualizaciones](../updates/01-updates.md)
- [Caché y rendimiento](../cache-performance/01-cache-performance.md)
- [Whitelabel](../whitelabel/01-whitelabel.md)
