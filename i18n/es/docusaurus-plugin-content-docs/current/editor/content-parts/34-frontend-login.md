---
title: Inicio de sesión del frontend
description: Muestra formularios de inicio de sesión, recordatorio de contraseña, registro y perfil para usuarios del frontend.
sidebar_position: 34
---

# Inicio de sesión del frontend

Usa la parte de contenido **Inicio de sesión frontend** para añadir inicio de sesión, cierre de sesión, recordatorio de contraseña, registro y gestión de perfil para los visitantes. Úsala para proteger artículos y niveles de estructura para usuarios registrados del frontend.

![Ajustes de Frontend login en el editor de artículos](/img/manual/es/frontend-login/01-editor.webp)

## Añadir esta parte de contenido {/* #add-this-content-part */}

1. Abre **Artículos** en el menú principal y elige **Centro de artículos**.
2. Despliega el nivel y haz clic en el botón de lápiz de la fila del artículo.
3. Elige el tipo de contenido en la lista desplegable y haz clic en **Añadir nueva parte de contenido**.
4. Rellena el formulario y haz clic en **Guardar & cerrar**.

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Template | Layout del formulario de inicio de sesión, los formularios de perfil y los mensajes. |
| Cookie expire | Duración del inicio de sesión Remember en segundos. Este valor solo se aplica cuando el visitante selecciona Remember. |
| Date format | Formato de fecha usado en el editor de perfil. |
| Locale | Idioma y región para las fechas del editor de perfil, como `de` o `de_DE`. |
| Validate login against | **Base de datos de perfiles de usuario**: acepta perfiles de usuario del frontend. **Base de datos de usuarios backend**: acepta usuarios del backend. **Aceptar correo electrónico como nombre de usuario**: permite la dirección de correo en el campo de inicio de sesión. |
| Frontend user profile | **Registro**: permite a los visitantes crear un perfil. **Gestionado por el usuario**: permite a los visitantes editar su perfil. |
| Alias, aid=ID, id=ID | Página para el enlace de gestión de perfil. Introduce un alias, `aid=ID` o `id=ID`, o usa el botón del explorador de artículos. |

### Formularios y estados {/* #forms-and-states */}

- Un visitante que no ha iniciado sesión ve el formulario de inicio de sesión.
- Un visitante autenticado ve el cuadro de sesión iniciada y el enlace de cierre de sesión.
- El formulario de recordatorio de contraseña envía el nombre de inicio de sesión o una contraseña nueva.
- Los enlaces de registro y gestión de perfil aparecen cuando están habilitados.

## Notas {/* #notes */}

:::note
El campo de inicio de sesión acepta un nombre de inicio de sesión. Activa **Aceptar correo electrónico como nombre de usuario** para aceptar también direcciones de correo.
:::

:::note
El enlace de gestión de perfil abre la página de redirección configurada cuando **Gestionado por el usuario** está habilitado.
:::

:::note
Un recordatorio de contraseña con una dirección de correo conocida envía el nombre de inicio de sesión. Con un nombre de inicio de sesión conocido, restablece la contraseña y envía la contraseña nueva por correo.
:::

:::note
La cookie Remember se establece solo cuando el visitante selecciona Remember y la duración de la cookie es mayor que cero.
:::

:::note
El registro y la edición de perfil necesitan una configuración de formulario de perfil correspondiente en el sitio. La parte de contenido añade los enlaces y estados.
:::

:::tip
Desactiva **Registro** o **Gestionado por el usuario** para ocultar el enlace correspondiente del bloque de perfil.
:::

:::warning
Los artículos y niveles protegidos redirigen a los visitantes a la página de inicio de sesión definida en la plantilla del sitio. Después de iniciar sesión, los visitantes vuelven a la página protegida.
:::

:::warning
Para cerrar sesión, enlaza a una página con el parámetro `feLogout`. El cierre de sesión termina la sesión del frontend para todo el sitio y también borra un inicio de sesión Remember guardado para ese navegador.
:::

:::warning
Si ambas bases de datos de inicio de sesión están deshabilitadas, ningún visitante puede iniciar sesión mediante esta parte de contenido.
:::

## Véase también {/* #see-also */}

- [Proteger contenido con inicio de sesión del frontend](../protect-content/01-protect-content.md)
- [Libro de visitas/comentario](28-guestbook.md)
- [Formulario](25-form.md)
- [Idiomas](../languages/01-languages.md)
