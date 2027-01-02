---
title: Proteger contenido con inicio de sesión del frontend
description: Restringe niveles de estructura, partes de contenido individuales y descargas de archivos a visitantes que han iniciado sesión como usuarios del frontend.
sidebar_position: 1
---

# Proteger contenido con inicio de sesión del frontend

phpwcms puede ocultar partes del sitio web a visitantes anónimos. La protección usa las cuentas de **usuario del frontend** descritas en [Usuarios y grupos de usuarios](../../administrator/users-usergroups/01-users-and-usergroups.md) y la parte de contenido **Inicio de sesión frontend** descrita en [Inicio de sesión del frontend](../content-parts/34-frontend-login.md). Esta página explica los tres interruptores que deciden qué está protegido y cómo llegan los visitantes al formulario de inicio de sesión.

## Antes de empezar {/* #before-you-start */}

- Un nivel de estructura contiene la parte de contenido **Inicio de sesión frontend**, para que los visitantes puedan iniciar sesión y registrarse.
- Sabes qué niveles, partes de contenido o archivos necesitan protección. La protección se aplica solo cuando un usuario del frontend ha iniciado sesión o no; las cuentas del backend son independientes a menos que la parte de contenido de inicio de sesión las acepte.

## Los tres interruptores de protección {/* #the-three-protection-switches */}

| Interruptor | Dónde | Protege |
| --- | --- | --- |
| **Visible sólo para usuarios registrados** | Formulario de nivel de estructura, **Estado dentro del menú** | El nivel y cada nivel debajo de él |
| **Solo visible para usuarios registrados de frontend** | Formulario de parte de contenido, fila **Estado** | Esta única parte de contenido |
| **Descarga asegurada de frontend solamente** | Formulario de subida y edición de archivos, fila **Estado** | Descargas y búsquedas de archivos de este archivo |

Los tres interruptores están desactivados de forma predeterminada. Los visitantes anónimos omiten el contenido protegido; los usuarios del frontend autenticados lo ven.

![Formulario de parte de contenido con el interruptor Only visible for logged-in frontend users](/img/manual/es/protect-content/01-content-part-switch.webp)

## Proteger un nivel de estructura y sus hijos {/* #protect-a-structure-level-and-its-children */}

1. Abre **Artículos** en el menú principal y elige el nivel de estructura.
2. Edita el nivel en el formulario de estructura.
3. Activa **Visible sólo para usuarios registrados** en la sección **Estado dentro del menú**.
4. Haz clic en **Actualizar el contenido** (nivel nuevo: **Crear contenido**) para permanecer en el formulario, o en **Guardar & cerrar** para volver al árbol de estructura.

El indicador bloquea el nivel y cada nivel debajo de él. Cuando un visitante anónimo solicita una página protegida:

1. phpwcms almacena la URL solicitada en la sesión.
2. El visitante se redirige con HTTP 401 a la URL del formulario de inicio de sesión.
3. Después de un inicio de sesión correcto en el frontend, el visitante vuelve a la URL almacenada.

La URL del formulario de inicio de sesión procede del campo **URL de inicio de sesión FE** de la plantilla de layout. Cuando ese campo está vacío, se usa el valor predeterminado de plantilla de URL del formulario de inicio de sesión.

:::warning
La protección se hereda: un nivel protegido protege a todos sus hijos. Quita el indicador del nivel protegido para abrir de nuevo todo el subárbol.
:::

:::note
Los niveles protegidos se omiten en el sitemap. Consulta [Parte de contenido Sitemap](../content-parts/21-sitemap.md).
:::

## Proteger una sola parte de contenido {/* #protect-a-single-content-part */}

1. Abre el artículo en el editor de artículos (consulta [Editar y publicar un artículo](../articles/02-edit-and-publish.md)).
2. Haz clic en la parte de contenido para editarla.
3. En la fila **Estado**, activa **Solo visible para usuarios registrados de frontend**.
4. Haz clic en **Guardar & cerrar**.

La parte de contenido permanece en el backend y en el artículo, pero los visitantes anónimos no la ven en la página. Los usuarios del frontend autenticados la ven con normalidad. Usa este interruptor para un bloque solo para miembros dentro de un artículo por lo demás público, por ejemplo un enlace de descarga o un aviso para miembros.

:::note
Las listas de partes de contenido y la parte de contenido show-content respetan el mismo indicador para las partes de contenido. Una parte de contenido protegida tampoco se muestra allí a visitantes anónimos.
:::

## Proteger descargas de archivos {/* #protect-file-downloads */}

1. Sube el archivo o abre su formulario **Editar la información de archivo** en el centro de archivos. Consulta [Subir archivos](../files-images/02-upload-files.md).
2. En la fila **Estado**, activa **Descarga asegurada de frontend solamente**.
3. Mantén **Activo** y **Público** activados cuando el archivo deba ofrecerse en el sitio web.
4. Guarda.

Los archivos marcados con **Descarga asegurada de frontend solamente** se omiten de las búsquedas de archivos del frontend para visitantes anónimos. Los usuarios del frontend autenticados obtienen el archivo con normalidad. Las partes de contenido que incrustan el archivo, por ejemplo listas de descargas y galerías, no reciben datos del archivo para visitantes anónimos. Lo que ve entonces un visitante depende de la plantilla de la parte de contenido.

:::note
El interruptor solo funciona junto con la parte de contenido **Inicio de sesión frontend**. Cuando ningún usuario del frontend puede iniciar sesión, nadie puede acceder al archivo protegido.
:::

## Inicio de sesión, cierre de sesión y vuelta atrás {/* #login-logout-and-the-way-back */}

- Los visitantes inician sesión mediante la parte de contenido **Inicio de sesión frontend**. **Remember** mantiene el inicio de sesión activo durante la duración de cookie configurada.
- Los enlaces de recordatorio de contraseña y registro aparecen en esa parte de contenido cuando los habilitas en sus ajustes.
- El cierre de sesión se ejecuta mediante una URL de página con el parámetro `feLogout`. El cierre de sesión termina la sesión del frontend para todo el sitio y borra un inicio de sesión Remember guardado para ese navegador.
- Las secciones de plantilla como `LOGGED_IN` y `LOGGED_OUT` muestran marcado distinto a visitantes autenticados y anónimos. Consulta [Funciones de inicio de sesión](../../integrator/replacement-tags/09-login-functions.md).

## Acceso por grupos (experimental) {/* #group-access-experimental */}

El archivo de configuración contiene el interruptor experimental `usergroup_support`. Está desactivado de forma predeterminada. Cuando se habilita, el formulario del nivel de estructura muestra un selector adicional **Acceso (Grupos de usuarios)** donde mueves los grupos de miembros a la lista de acceso del nivel.

:::warning
En phpwcms 2.x el selector almacena los grupos elegidos con el nivel, pero el frontend aún no evalúa la pertenencia a grupos. Usa **Visible sólo para usuarios registrados** para una protección que se aplique realmente. Trata el acceso por grupos como una preparación para una función futura, no como una barrera de seguridad.
:::

## Véase también {/* #see-also */}

- [Parte de contenido Frontend login](../content-parts/34-frontend-login.md)
- [Funciones de inicio de sesión](../../integrator/replacement-tags/09-login-functions.md)
- [Usuarios y grupos de usuarios](../../administrator/users-usergroups/01-users-and-usergroups.md)
- [Árbol de estructura](../structure/01-structure-tree.md)
