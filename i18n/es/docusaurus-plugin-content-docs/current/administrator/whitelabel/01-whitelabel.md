---
title: Whitelabel
description: Activa una licencia whitelabel firmada y cambia la marca del backend de phpwcms por la tuya.
sidebar_position: 1
---

# Whitelabel

El modo whitelabel sustituye el nombre y la identidad de phpwcms en el backend por tu propia marca. Requiere una clave de licencia válida y firmada. Sin una clave válida, la instalación mantiene la marca estándar de phpwcms.

![El grupo de ajustes White Label Branding en la página Configuration](/img/manual/es/whitelabel/01-whitelabel.webp)

## Requisitos {/* #requirements */}

- Una clave de licencia whitelabel emitida para tu instalación.
- Una firma válida en la clave. phpwcms verifica la firma antes de activar el modo whitelabel.
- La extensión `sodium` de PHP. Es opcional para phpwcms en sí, pero whitelabel nunca se activa sin ella.
- Un nombre de host que coincida con el patrón de dominio de la clave de licencia.

La clave de licencia contiene el nombre del licenciatario, el patrón de dominio, el nombre de la marca y una fecha de caducidad opcional. Una clave caducada desactiva el modo whitelabel. El patrón de dominio acepta cualquier host, un dominio exacto o un dominio comodín.

## Activar una licencia {/* #activate-a-license */}

1. Abre **System → Configuration**.
2. Despliega **White Label Branding**.
3. Introduce la clave de licencia en `whitelabel_key`.
4. Haz clic en **Save values**.

La página guarda la clave, la comprueba y muestra un aviso cuando la clave no es válida para esta instalación. La clave se almacena como secreto. Deja el campo vacío para conservar la clave actual.

Para eliminar una clave almacenada, selecciona **Remove license**, confirma el diálogo y haz clic en **Save values**.

El asistente de configuración valida una clave pegada antes de la instalación y muestra el licenciatario, el dominio y la fecha de caducidad.

## Ajustes de marca {/* #brand-settings */}

Los campos de marca aparecen en el grupo **White Label Branding** una vez que hay una licencia válida activa. Los valores de configuración prevalecen sobre los valores de la licencia cuando ambos están definidos.

| Ajuste | Valor predeterminado | Efecto |
| --- | --- | --- |
| `whitelabel_key` | vacío | Clave de licencia firmada. Vacía o no válida significa la marca estándar de phpwcms. |
| `brand_name` | vacío | Nombre del producto que sustituye a phpwcms en la interfaz del backend, los títulos de página, las etiquetas y los mensajes. |
| `brand_logo_light` | vacío | URL o ruta del logotipo para el tema claro en la cabecera del backend y la página de inicio de sesión. |
| `brand_logo_dark` | vacío | Logotipo para el tema oscuro. Usa `brand_logo_light` como alternativa. |
| `brand_logo_email` | vacío | Logotipo de correo como URL o imagen de mapa de bits incrustada. Se aceptan PNG, JPG, WebP y GIF. |
| `brand_custom_css` | vacío | URL o ruta de la hoja de estilos aplicada como enlace en el backend. |
| `brand_support_url` | vacío | URL de soporte o documentación. |
| `brand_url` | vacío | URL del sitio web del producto usada en el pie de página. |
| `brand_copyright` | vacío | Texto de derechos de autor del pie de página. |

## Qué cambia el modo whitelabel {/* #what-whitelabel-mode-changes */}

- Las cadenas de idioma del backend y los textos de la interfaz que contienen el nombre de phpwcms usan el nombre de tu marca.
- El pie del backend, el pie de la página de inicio de sesión y el diálogo Acerca de muestran el nombre de tu marca, el logotipo, la URL y los derechos de autor.
- Las notas de versión del panel System Update usan el nombre de la marca.
- Se eliminan la metaetiqueta del generador y las cabeceras de respuesta de phpwcms.

:::note
- El prefijo de tabla de la base de datos es independiente de la licencia whitelabel. Una clave de licencia nunca cambia el prefijo de tabla.
- Se ignora un ajuste heredado de prefijo de tabla de marca dentro de una clave de licencia antigua. El prefijo de tabla procede solo de la configuración.
:::

:::warning
Guarda la clave de licencia en un lugar seguro. La página muestra la clave como un campo de contraseña vacío después de guardar.
:::

:::tip
Si el modo whitelabel no se activa, comprueba la extensión `sodium` y confirma que el nombre de host del sitio coincide con el patrón de dominio de la licencia.
:::

## Véase también {/* #see-also */}

- [Panel de administración](../admin-panel/01-admin-panel.md)
- [Actualizaciones](../updates/01-updates.md)
- [Usuarios y grupos de usuarios](../users-usergroups/01-users-and-usergroups.md)
