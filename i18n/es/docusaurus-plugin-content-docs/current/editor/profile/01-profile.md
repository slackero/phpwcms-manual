---
title: Perfil
description: Cambia tus datos de inicio de sesión, idioma del backend, tema, editor, selección de partes de contenido y autenticación de dos factores.
sidebar_position: 1
---

# Perfil

Tu perfil contiene los ajustes de tu propia cuenta y se aplica solo a tu sesión de backend. Ábrelo desde el icono de usuario de la cabecera del backend.

![Página Profile con la tarjeta de información de inicio de sesión y la selección de partes de contenido](/img/manual/es/profile/01-profile.webp)

## Ajustes de cuenta {/* #account-settings */}

1. Abre **Profile** desde el icono de usuario de la cabecera.
2. Cambia los campos de la tarjeta **Your login information**.
3. Haz clic en **Update** para guardar los cambios.

## Campos {/* #fields */}

| Campo | Finalidad |
| --- | --- |
| Username | Tu nombre de inicio de sesión. El nombre debe ser único. |
| New password | Una contraseña nueva. Deja el campo vacío para conservar la contraseña actual. La longitud mínima es de 5 caracteres. |
| Repeat new pwd | Repite la contraseña nueva. Ambos campos de contraseña deben coincidir. |
| Email | Tu dirección de correo. Un cambio de dirección envía una notificación a la dirección antigua. |
| Language | Idioma del backend de la interfaz de usuario. |
| Theme | Esquema de color del backend: **Automatic** sigue el ajuste del sistema, **Bright** usa el tema claro, **Dark** usa el tema oscuro. |
| WYSIWYG editor | Editor usado en partes de contenido con editor WYSIWYG: **Inactive**, **Default** con el editor predeterminado configurado, **CKEditor (Legacy)** o **TinyMCE 8**. |
| Select content parts | Tipos de parte de contenido que puedes añadir a un artículo. Desmarca un tipo para ocultarlo de tu lista de partes de contenido. |

Los campos de contraseña tienen un botón **Show password** que revela el texto introducido.

:::note
Cambiar la contraseña envía un correo de confirmación a la dirección de la cuenta.
:::

## Idiomas del backend {/* #backend-languages */}

La lista desplegable **Language** ofrece los mismos idiomas de backend que la página de inicio de sesión: 47 idiomas de las carpetas bajo `include/inc_lang/backend/`, cada uno mostrado con su nombre nativo. Consulta [Iniciar sesión en el backend](../../getting-started/02-login.md#backend-languages) para la lista completa con códigos y nombres en inglés.

| Código | Etiqueta en la lista | Nombre en inglés | Código | Etiqueta en la lista | Nombre en inglés | Código | Etiqueta en la lista | Nombre en inglés |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `AR` | العربية | Arabic | `BG` | Български | Bulgarian | `BN` | বাংলা | Bengali |
| `BS` | Bosanski | Bosnian | `CA` | Català | Catalan | `CS` | Čeština | Czech |
| `DA` | Dansk | Danish | `DE` | Deutsch | German | `DE-AT` | Deutsch (AT) | German (Austria) |
| `DE-CH` | Deutsch (CH) | German (Switzerland) | `EN` | English | English | `ES` | Español | Spanish |
| `ET` | Eesti | Estonian | `EU` | Euskara | Basque | `FI` | Suomi | Finnish |
| `FR` | Français | French | `GL` | Galego | Galician | `GR` | Ελληνικά | Greek |
| `HI` | हिन्दी | Hindi | `HR` | Hrvatski | Croatian | `HU` | Magyar | Hungarian |
| `ID` | Bahasa Indonesia | Indonesian | `IS` | Íslenska | Icelandic | `IT` | Italiano | Italian |
| `JA` | 日本語 | Japanese | `LT` | Lietuvių | Lithuanian | `LV` | Latviešu | Latvian |
| `MK` | Македонски | Macedonian | `MS` | MS | Malay | `NL` | Nederlands | Dutch |
| `NO` | Norsk | Norwegian | `PA` | ਪੰਜਾਬੀ | Punjabi | `PL` | Polski | Polish |
| `PT` | Português | Portuguese | `RO` | Română | Romanian | `RU` | Русский | Russian |
| `SK` | Slovenčina | Slovak | `SL` | Slovenščina | Slovenian | `SQ` | Shqip | Albanian |
| `SR` | Srpski | Serbian | `SV` | Svenska | Swedish | `TA` | தமிழ் | Tamil |
| `TR` | Türkçe | Turkish | `UA` | Українська | Ukrainian | `UR` | اردو | Urdu |
| `VI` | Tiếng Việt | Vietnamese | `ZH-CN` | 简体中文 | Chinese (Simplified) |  |  |  |

## Seleccionar partes de contenido {/* #select-content-parts */}

La cuadrícula de casillas **Select content parts** enumera cada tipo de parte de contenido. Un tipo marcado se ofrece cuando añades una parte de contenido a un artículo. Los tipos que tu cuenta no puede usar se muestran deshabilitados y no se pueden marcar.

:::note
El perfil no cambia la pertenencia a grupos, los derechos de administrador ni los permisos de niveles de estructura. Pide esos cambios a un administrador.
:::

## Autenticación de dos factores {/* #two-factor-authentication */}

La tarjeta **Two-Factor Authentication (2FA)** protege tu cuenta con un código adicional de 6 dígitos de una aplicación de autenticación como Google Authenticator, 1Password o Bitwarden durante el inicio de sesión.

### Activar 2FA {/* #enable-2fa */}

1. En la tarjeta 2FA, ve al paso **1. Scan QR Code with Authenticator App**: escanea el código QR con tu aplicación de autenticación o introduce la clave secreta manualmente.
2. En el paso **2. Enter Verification Code**, introduce el **6-digit code** de tu aplicación de autenticación.
3. Haz clic en **Confirm & Enable 2FA**.
4. La tarjeta muestra **Backup Recovery Codes** con ocho códigos de un solo uso. Guarda los códigos en un lugar seguro o usa **Copy Codes** para copiarlos. Los códigos se muestran solo esta vez.

:::warning
Cada código de recuperación de respaldo funciona una vez. Si pierdes el acceso a tu dispositivo de autenticación, inicia sesión con un código de recuperación de respaldo.
:::

### Desactivar 2FA {/* #disable-2fa */}

1. En la tarjeta 2FA, introduce tu **Current password** en el campo con el marcador de posición **Enter current password to disable**.
2. Haz clic en **Disable 2FA**.
3. Un mensaje de éxito confirma que la autenticación de dos factores se ha desactivado. Los códigos de respaldo almacenados se borran y vuelve el formulario de configuración.

:::note
Cuando 2FA está activado, la tarjeta muestra una insignia verde **Enabled** y cuántos códigos de recuperación de respaldo siguen disponibles.
:::

## Pasos siguientes {/* #next-steps */}

- Inicia sesión con tu cuenta: [Iniciar sesión en el backend](../../getting-started/02-login.md).
- Elige las partes de contenido con las que trabajas: [Partes de contenido](../content-parts/index.md).
- Añade una parte de contenido a un artículo: [Editar y publicar un artículo](../articles/02-edit-and-publish.md).
- Cambia el editor usado para las partes de contenido: [WYSIWYG HTML](../content-parts/03-wysiwyg-html.md).
