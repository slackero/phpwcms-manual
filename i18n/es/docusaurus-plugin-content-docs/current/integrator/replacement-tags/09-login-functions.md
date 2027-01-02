---
title: Funciones de inicio de sesión
description: Documenta las secciones y etiquetas de plantilla para el estado de inicio de sesión del frontend y el control de acceso.
sidebar_position: 9
---

# Funciones de inicio de sesión

phpwcms distingue la sesión del backend (editores, administradores) de una sesión del frontend. La capa de plantilla reacciona a ambas con marcado de sección y, con el script opcional felogin habilitado, con etiquetas de reemplazo de inicio de sesión.

## Sintaxis {/* #syntax */}

```
<!--LOGGED_IN_START//-->…<!--LOGGED_IN_END//-->
<!--LOGGED_OUT_START//-->…<!--LOGGED_OUT_END//-->
[LOGGED_IN]…[/LOGGED_IN]
```

## Secciones LOGGED_IN y LOGGED_OUT {/* #logged_in-and-logged_out-sections */}

Escribe las dos secciones de comentario en cualquier lugar de la plantilla de layout, la plantilla de parte de contenido o el código de cabecera/pie del backend. Mientras se renderiza la página, phpwcms comprueba el estado del usuario del frontend:

- El usuario ha iniciado sesión: se conserva el contenido de la sección `LOGGED_IN` (se eliminan los marcadores de comentario) y se elimina toda la sección `LOGGED_OUT`.
- El usuario no ha iniciado sesión: se conserva el contenido de `LOGGED_OUT` y se elimina la sección `LOGGED_IN`.

La comprobación devuelve verdadero solo cuando existe una sesión y la sesión contiene el nombre de inicio de sesión de un usuario activado, con protecciones contra inyección GET/POST en la clave de sesión. Sin sesión devuelve falso.

Ambas secciones de comentario se resuelven dentro de la pasada de reemplazo principal. La forma de corchetes `[LOGGED_IN]…[/LOGGED_IN]` —conserva el contenido mientras hay sesión iniciada, semántica de guarda estándar en caso contrario— se incluye como script de renderizado del frontend opcional en la carpeta de scripts deshabilitados y necesita que ese script esté habilitado.

Un cierre de sesión correcto del frontend se ejecuta mediante el valor GET o POST `feLogout`; por tanto, los enlaces de cierre de sesión apuntan a la página actual extendida con `feLogout`.

## PERMIT_ACCESS y niveles protegidos {/* #permit_access-and-protected-levels */}

Un nivel de estructura con el indicador "registered only" bloquea cada nivel debajo de él. El indicador recorre la ruta de niveles de la solicitud actual; una coincidencia pone `PERMIT_ACCESS` en falso. Cuando es falso y ningún usuario del frontend ha iniciado sesión:

1. La URL actual se almacena en la sesión para el camino de vuelta.
2. La solicitud se redirige con HTTP 401 a la URL del formulario de inicio de sesión —el campo de URL de inicio de sesión del frontend de la plantilla cuando está definido (un `{SITE}` inicial se expande), si no el valor predeterminado de plantilla de URL del formulario de inicio de sesión—.

Las partes de contenido llevan su propio indicador de concesión; con un usuario del frontend autenticado, las partes con nivel de permiso 2 se vuelven visibles; sin inicio de sesión se omiten. La selección de artículos respeta el mismo indicador.

La cookie de remember-me se lee antes del ensamblaje de la página, así que un inicio de sesión recordado se aplica sin un nuevo POST.

## Parte de contenido Frontend login {/* #frontend-login-content-part */}

La parte de contenido integrada "Frontend login" renderiza el formulario de inicio de sesión estándar desde su plantilla. Usa las secciones de plantilla `LOGIN_FORM` (formulario mientras no hay sesión) y `LOGIN_IS` (estado mientras hay sesión) más secciones de perfil y recordatorio, y rellena:

| Campo | Valor |
| ----- | ----- |
| `{LOGIN_URL}` y `{FORM_TARGET}` | la URL de acción del formulario; después del inicio de sesión el lector vuelve a la URL de redirección almacenada o a la página actual |
| `{LOGIN}` | nombre de inicio de sesión actual dentro de la sección de sesión iniciada |
| `[REGISTER_PROFILE]` / `[MANAGE_PROFILE]` / `[REMINDER_FORM]` | enlaces cuando la parte de contenido habilita el registro, la gestión de perfil o el recordatorio de contraseña |

El script de ejemplo relacionado en la carpeta de scripts deshabilitados añade el marcado `{FE_USER_REGISTER}` y `{FE_USER_MANAGE}` para un formulario de registro personalizado.

## Etiquetas del script felogin {/* #felogin-script-tags */}

El ejemplo de inicio de sesión incluido funciona con dos scripts deshabilitados por defecto —copia los scripts init y de renderizado de las carpetas de scripts deshabilitados a las carpetas activas—. Los usuarios y contraseñas residen en el archivo INI de inicio de sesión; los niveles de inicio de sesión se asignan a ID de niveles de estructura.

| Etiqueta | Valor |
| --- | ----- |
| `{FELOGIN}` | Formulario completo de inicio o cierre de sesión desde la plantilla de inicio o cierre de sesión. |
| `{FELOGIN_USER}` | Nombre de inicio de sesión del usuario actualmente autenticado, escapado para HTML. |
| `{FELOGOUT_PREFIX}` / `{FELOGOUT_SUFFIX}` | HTML alrededor del nombre de usuario en el enlace de cierre de sesión, a partir de los ajustes de prefijo y sufijo del enlace de cierre de sesión. |
| `{FELOGIN_ERROR}` | Lista de errores envuelta por los ajustes de prefijo y sufijo de error, vacía cuando no hay error. |
| `{FELOGIN_ACTION}` | Dentro de la plantilla de inicio de sesión: acción del formulario que apunta al nivel de inicio de sesión. |
| `{FELOGIN_LOGOUT_URL}` | Dentro de la plantilla de cierre de sesión: URL de cierre de sesión con el valor GET `logout` configurado. |

Las etiquetas de nivel de página (`{FELOGIN}`, `{FELOGIN_USER}`, `{FELOGOUT_PREFIX}`, `{FELOGOUT_SUFFIX}`, `{FELOGIN_ERROR}`) se renderizan solo mientras el script init de felogin está activo. Los marcadores `@@Text@@` dentro de las plantillas incluidas se resuelven mediante la pasada de idioma.

El enlace de cierre de sesión de felogin aparece como un último nivel virtual en la navegación cuando el ajuste del enlace de cierre de sesión está definido en el archivo INI; los renderizadores de navegación lo recogen como una entrada normal.

## Inicio de sesión del backend {/* #backend-login */}

El formulario de inicio de sesión del backend maneja editores y administradores. La URL de redirección almacenada se aplica en cambio a la parte de contenido de inicio de sesión del frontend: después de un inicio de sesión correcto envía al lector a la URL almacenada (definida por la redirección `PERMIT_ACCESS`) o de vuelta a la página actual.

## Ejemplos {/* #examples */}

Muestra un enlace de cierre de sesión solo mientras hay sesión iniciada:

```html
<!--LOGGED_IN_START//--><a href="https://example.com/index.php?feLogout=1">Log out</a><!--LOGGED_IN_END//-->
<!--LOGGED_OUT_START//--><a href="{SITE}login">Log in</a><!--LOGGED_OUT_END//-->
```

Coloca el formulario felogin en una plantilla de layout:

```
{FELOGIN}
```

:::note
- Las etiquetas `{LOGIN}`, `{LOGIN_REDIRECT_ELSE}` y `{PERMIT_ACCESS…}` de documentación anterior no tienen manejador en phpwcms 2.x. Usa el marcado de sección de arriba y el comportamiento de `PERMIT_ACCESS`, o un script de renderizado del frontend.
- La redirección de inicio de sesión usa HTTP 401; la redirección va a la URL de inicio de sesión del frontend de la plantilla o al valor predeterminado de URL del formulario de inicio de sesión.
:::

## Véase también {/* #see-also */}

- [Etiquetas de sitio y servidor](03-site.md)
- [Etiquetas de meta y cabecera](07-meta.md)
- [Funciones y etiquetas varias](11-functions-misc.md)
