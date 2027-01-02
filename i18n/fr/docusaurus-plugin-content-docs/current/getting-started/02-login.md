---
title: Se connecter au backend
description: Connectez-vous au backend de phpwcms et choisissez la langue du backend.
sidebar_position: 2
---

# Se connecter au backend

Utilisez la page de connexion pour vous connecter au backend de phpwcms. Après la connexion, vous voyez le tableau de bord du backend.

![Page de connexion au backend phpwcms](/img/manual/fr/login/01-login.webp)

1. Ouvrez `http://<your-site>/login.php` dans un navigateur.
2. Saisissez votre **Identifiant** et votre **Mot de passe**.
3. Choisissez votre **Langue de l’interface d’administration** dans la liste déroulante. Vous pouvez la modifier plus tard dans votre profil. La liste **Thème** voisine bascule le backend entre Automatic, Bright et Dark.
4. Cliquez sur **Connection**.

Si vous avez oublié votre mot de passe, utilisez **Mot de passe oublié ?** sur la page de connexion et suivez les instructions reçues par e-mail.

## Langues du backend {/* #backend-languages */}
phpwcms est livré avec 47 langues de backend. La liste de la liste déroulante **Langue de l’interface d’administration** provient des dossiers situés sous `include/inc_lang/backend/` ; chaque fichier de langue porte son propre nom natif, la liste déroulante affiche donc le nom dans cette langue.

| Code | Libellé de la liste | Nom anglais | Code | Libellé de la liste | Nom anglais | Code | Libellé de la liste | Nom anglais |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `AR` | العربية | Arabe | `BG` | Български | Bulgare | `BN` | বাংলা | Bengali |
| `BS` | Bosanski | Bosniaque | `CA` | Català | Catalan | `CS` | Čeština | Tchèque |
| `DA` | Dansk | Danois | `DE` | Deutsch | Allemand | `DE-AT` | Deutsch (AT) | Allemand (Autriche) |
| `DE-CH` | Deutsch (CH) | Allemand (Suisse) | `EN` | English | Anglais | `ES` | Español | Espagnol |
| `ET` | Eesti | Estonien | `EU` | Euskara | Basque | `FI` | Suomi | Finnois |
| `FR` | Français | Français | `GL` | Galego | Galicien | `GR` | Ελληνικά | Grec |
| `HI` | हिन्दी | Hindi | `HR` | Hrvatski | Croate | `HU` | Magyar | Hongrois |
| `ID` | Bahasa Indonesia | Indonésien | `IS` | Íslenska | Islandais | `IT` | Italiano | Italien |
| `JA` | 日本語 | Japonais | `LT` | Lietuvių | Lituanien | `LV` | Latviešu | Letton |
| `MK` | Македонски | Macédonien | `MS` | MS | Malais | `NL` | Nederlands | Néerlandais |
| `NO` | Norsk | Norvégien | `PA` | ਪੰਜਾਬੀ | Pendjabi | `PL` | Polski | Polonais |
| `PT` | Português | Portugais | `RO` | Română | Roumain | `RU` | Русский | Russe |
| `SK` | Slovenčina | Slovaque | `SL` | Slovenščina | Slovène | `SQ` | Shqip | Albanais |
| `SR` | Srpski | Serbe | `SV` | Svenska | Suédois | `TA` | தமிழ் | Tamoul |
| `TR` | Türkçe | Turc | `UA` | Українська | Ukrainien | `UR` | اردو | Ourdou |
| `VI` | Tiếng Việt | Vietnamien | `ZH-CN` | 简体中文 | Chinois (simplifié) |  |  |  |

:::note
La page de connexion ne liste que les langues de backend qui possèdent un fichier `lang.inc.php`. Une langue ajoutée avec son fichier apparaît dans la liste au prochain chargement de la page.
:::

## Ce que vous voyez après la connexion {/* #what-you-see-after-login */}
Le backend s'ouvre sur votre tableau de bord. Le menu principal se trouve à gauche, la barre supérieure contient **Prévisualisation**, **Lancer la recherche**, **Profil** et **Déconnexion**. Poursuivez avec la [Visite du backend](03-backend-tour.md).
