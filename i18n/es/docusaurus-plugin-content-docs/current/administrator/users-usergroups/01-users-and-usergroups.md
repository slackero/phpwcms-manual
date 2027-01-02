---
title: Usuarios y grupos de usuarios
description: Gestiona cuentas de usuario del backend y del frontend, grupos de usuarios y permisos de administración en phpwcms.
sidebar_position: 1
---

# Usuarios y grupos de usuarios

Una cuenta de usuario contiene credenciales de acceso y pertenece al frontend, al backend o a ambos. Los grupos de usuarios agrupan usuarios para listas de miembros y para permisos de administración.

Abre **Admin → User administration** para gestionar cuentas y **Admin → User groups** para gestionar grupos.

![Vista general de usuarios con cuentas del backend y del frontend](/img/manual/es/users-and-usergroups/01-users.webp)

![Página User groups con la lista general de grupos](/img/manual/es/users-and-usergroups/02-usergroups.webp)

## Usuarios del backend y del frontend {/* #backend-and-frontend-users */}

Usa **Login section** en el formulario de usuario para elegir dónde puede iniciar sesión la cuenta:

| Opción | Efecto |
| --- | --- |
| Frontend | La cuenta inicia sesión solo en páginas protegidas del frontend. |
| Backend | La cuenta inicia sesión solo en el backend de phpwcms. |
| Frontend and backend | La cuenta puede iniciar sesión en ambas áreas. |

**Login section** decide dónde puede iniciar sesión una cuenta: solo las cuentas con **Backend** o **Frontend and backend** pueden acceder al backend. El interruptor **User is admin** concede derechos del panel de administración; no controla el acceso al backend. Una cuenta con **Frontend and backend** y el interruptor de administrador ve el backend y también puede entrar en niveles protegidos del frontend.

## Crear un usuario {/* #create-a-user */}

1. Abre **Admin → User administration**.
2. Haz clic en **Create new user**.
3. Introduce **Username**, **Password**, **Email** y **Real name**.
4. Selecciona la **Login section**. Elige **Backend** o **Frontend and backend** para el acceso al backend.
5. Activa **Set user active** para que la cuenta pueda iniciar sesión.
6. Activa **User is admin** cuando la cuenta necesite derechos del panel de administración.
7. Opcionalmente, activa **Send an email to new user with the account information**.
8. Haz clic en **Send user data**.

## Editar un usuario {/* #edit-a-user */}

1. Abre **Admin → User administration**.
2. Usa el campo de filtro para encontrar la cuenta.
3. Haz clic en **Edit user** en la fila del usuario.
4. Cambia los campos. Deja el campo de contraseña vacío para conservar la contraseña actual.
5. Opcionalmente, abre la pestaña **Select content parts** para restringir los tipos de parte de contenido que este usuario puede insertar. Se permiten todos los tipos cuando todas las casillas están marcadas.
6. Haz clic en **Update user data**.

En el formulario de edición también puedes restablecer o desactivar la autenticación de dos factores de la cuenta.

### Pestañas del formulario de edición {/* #edit-form-tabs */}

El formulario de edición de un usuario existente tiene cuatro pestañas. El formulario de creación solo tiene las pestañas **Send user data** y **Select content parts**.

| Pestaña | Contenido |
| --- | --- |
| Send user data | Datos de inicio de sesión, datos de contacto, sección de inicio de sesión, estado activo, interruptor de administrador y restablecimiento de 2FA |
| Select content parts | Cuadrícula de casillas que limita los tipos de parte de contenido que este usuario puede insertar |
| User groups | Una insignia por grupo activo. Verde significa que el usuario es miembro, rojo que no lo es. Haz clic en una insignia verde para abrir el editor de grupos (cuando eres miembro de ese grupo) |
| Users online | Las últimas 30 horas de inicio de sesión de esta cuenta, las más recientes primero |

![Formulario de edición de usuario con la pestaña User groups mostrando insignias verdes de membresía](/img/manual/es/users-and-usergroups/03-edit-user-groups-tab.webp)

![Formulario de edición de usuario con la pestaña Users online enumerando inicios de sesión recientes](/img/manual/es/users-and-usergroups/04-edit-user-log-tab.webp)

La pestaña **User groups** es una vista general rápida; añades o quitas miembros en **Admin → User groups** como se describe abajo.

## Campos de usuario {/* #user-fields */}

| Campo | Finalidad |
| --- | --- |
| Username | Nombre de inicio de sesión único. |
| Password | Contraseña de inicio de sesión. En el formulario de edición, un campo vacío conserva la contraseña actual. |
| Email | Dirección para los correos de la cuenta y los mensajes de restablecimiento de contraseña. |
| Real name | Nombre visible del usuario. |
| Login section | Frontend, Backend o Frontend and backend. |
| Set user active | Las cuentas inactivas no pueden iniciar sesión pero permanecen en la lista. |
| User is admin | Concede derechos del panel de administración. El acceso al backend lo controla la Login section. |
| Verification | Envía los datos de la cuenta al nuevo usuario por correo. |
| Select content parts | Limita los tipos de parte de contenido que el usuario puede insertar. |

Eliminar un usuario quita la cuenta de circulación. La cuenta ya no aparece en las listas de inicio de sesión.

## Gestionar grupos {/* #manage-groups */}

1. Abre **Admin → User groups**.
2. Haz clic en **Add group**.
3. Introduce **Name** y **Description**.
4. Usa las listas **Selection** para mover usuarios al grupo.
5. Define la cuenta como **Active**.
6. Haz clic en **Update** o en **Create**.

La vista general enumera cada grupo con su recuento de miembros. Usa **Edit permissions** para cambiar un grupo, el icono de ojo para alternar el estado activo o el icono de papelera para eliminar el grupo. Desactivar o eliminar un grupo no afecta a sus cuentas de usuario.

## Permisos {/* #permissions */}

Los grupos controlan el acceso de dos formas:

- **Grupos de miembros** contienen una lista de usuarios. Los niveles de estructura protegidos del frontend hacen referencia a estos grupos para decidir quién puede ver el nivel.
- **Grupos de permisos** conceden acceso a las páginas de administración del backend. Los nombres de grupo son fijos y no se pueden editar en el editor de grupos. Solo los superadministradores pueden modificar grupos de sistema o de módulos.

Los superadministradores obtienen además acceso a System Update, Security Check, Configuration y phpinfo().

Los permisos de editor se conceden mediante el mismo editor de grupos. Las claves de permiso son nombres internos; el editor de grupos muestra las insignias correspondientes como **Articles - News** o **Files - File center**:

| Función | Clave de permiso |
| --- | --- |
| Niveles de estructura | `artstruc` |
| Centro de artículos | `artcent` |
| Crear artículos | `artnew` |
| Página **News** del menú Articles | `artnews` |
| Centro de archivos | `filecent` |
| Subida de archivos | `fileupload` |
| Acciones de archivos | `fileaction` |
| Eliminación de archivos y limpieza final | `filedelete` |
| Menú Modules | Pertenencia al grupo del módulo |

## Referencia del panel de administración {/* #admin-panel-reference */}

La visibilidad de las páginas de administración sigue estos permisos:

| Página | Permiso |
| --- | --- |
| Email Templates | Permiso de plantillas de correo electrónico |
| User administration | Permiso de administración de usuarios |
| User groups | Permiso de grupos de usuarios |
| Pictures Alias | Permiso de alias de imágenes |
| File categories | Permiso de categorías de archivos |
| Alias | Permiso de alias |
| Link & Redirect | Permiso de enlaces y redirecciones |
| Page layout | Permiso de layout de página |
| Templates | Permiso de plantillas |
| Template Translations | Permiso de plantillas |
| Custom Content Parts | Permiso de partes de contenido personalizadas |
| phpinfo() | Solo superadministradores |
| System Update | Solo superadministradores |
| Security Check | Solo superadministradores |
| Configuration | Solo superadministradores |

El menú **System** solo se renderiza para superadministradores. Otros administradores aún pueden ejecutar directamente las dos acciones de mantenimiento cuando tienen el permiso correspondiente: **Flush image cache** requiere el permiso de administrador (`adm`), y **Remove delete files** requiere el permiso de administrador (`adm`) o de eliminación de archivos (`filedelete`).

:::warning
Los administradores omiten la propiedad de artículos. Las cuentas sin derechos de administrador solo pueden editar los artículos que poseen, salvo que pertenezcan al permiso de todos los artículos.
:::

:::note
- Cada módulo instalado añade su propio grupo en la primera visita a la página de grupos. La visibilidad del menú del módulo sigue la pertenencia a ese grupo.
- La autenticación de dos factores la configura cada usuario en su propio perfil. Los administradores pueden restablecerla desde el formulario de edición de usuario.
- Las contraseñas deben contener al menos cinco caracteres.
:::

## Véase también {/* #see-also */}

- [Panel de administración](../admin-panel/01-admin-panel.md)
- [Iniciar sesión](../../getting-started/02-login.md)
- [Perfil](../../editor/profile/01-profile.md)
