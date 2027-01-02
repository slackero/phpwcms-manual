---
title: Iniciar sesión en el backend
description: Accede al backend de phpwcms y elige el idioma del backend.
sidebar_position: 2
---

# Iniciar sesión en el backend

Usa la página de inicio de sesión para entrar en el backend de phpwcms. Después de iniciar sesión verás el panel del backend.

![Página de inicio de sesión del backend de phpwcms](/img/manual/es/login/01-login.webp)

1. Abre `http://<your-site>/login.php` en un navegador.
2. Introduce tu **Nombre de usuario** y tu **Contraseña**.
3. Elige tu **Idioma** en la lista desplegable. Puedes cambiarlo más tarde en tu perfil. La lista **Tema** que hay al lado cambia el backend entre Automatic, Bright y Dark.
4. Haz clic en **Ingresar**.

Si olvidas tu contraseña, usa **&Iquest;Olvidó su contraseña?** en la página de inicio de sesión y sigue las instrucciones del correo electrónico.

## Idiomas del backend {/* #backend-languages */}
phpwcms incluye 47 idiomas de backend. La lista del desplegable **Idioma** procede de las carpetas dentro de `include/inc_lang/backend/`; cada archivo de idioma incluye su propio nombre nativo, por lo que el desplegable muestra el nombre en ese idioma.

| Código | Etiqueta del desplegable | Nombre en inglés | Código | Etiqueta del desplegable | Nombre en inglés | Código | Etiqueta del desplegable | Nombre en inglés |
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

:::note
La página de inicio de sesión solo muestra los idiomas de backend que tienen un archivo `lang.inc.php`. Un idioma añadido junto con su archivo aparece en la lista la próxima vez que se cargue la página.
:::

## Qué ves después de iniciar sesión {/* #what-you-see-after-login */}
El backend se abre en tu panel. El menú principal está a la izquierda y la barra superior tiene **Vista previa**, **Comenzar la búsqueda**, **Perfil** y **Cerrar sesión**. Continúa con el [Recorrido por el backend](03-backend-tour.md).
