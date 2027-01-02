---
title: Profil
description: Modifiez vos données de connexion, la langue du backend, le thème, le choix de l'éditeur, la sélection des parties de contenu et l'authentification à deux facteurs.
sidebar_position: 1
---

# Profil

Votre profil contient les paramètres de votre propre compte et s'applique uniquement à votre session du backend. Ouvrez-le depuis l'icône utilisateur dans l'en-tête du backend.

![Page Profil avec la carte des informations de connexion et la sélection des parties de contenu](/img/manual/fr/profile/01-profile.webp)

## Paramètres du compte {/* #account-settings */}
1. Ouvrez **Profil** depuis l'icône utilisateur de l'en-tête.
2. Modifiez les champs de la carte **Vos informations de connexion**.
3. Cliquez sur **Valider les modifications** pour enregistrer les modifications.

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Username | Votre nom de connexion. Le nom doit être unique. |
| New password | Un nouveau mot de passe. Laissez le champ vide pour conserver le mot de passe actuel. La longueur minimale est de 5 caractères. |
| Repeat new pwd | Répète le nouveau mot de passe. Les deux champs de mot de passe doivent correspondre. |
| Email | Votre adresse e-mail. Une adresse modifiée envoie une notification à l'ancienne adresse. |
| Language | Langue du backend de l'interface utilisateur. |
| Theme | Schéma de couleurs du backend : **Auto (Système)** suit le paramètre du système, **Clair** utilise le thème clair, **Sombre** utilise le thème sombre. |
| WYSIWYG editor | Éditeur utilisé dans les parties de contenu disposant d'un éditeur WYSIWYG : **Inactif**, **Par défaut** avec l'éditeur par défaut configuré, **CKEditor (hérité)** ou **TinyMCE 8**. |
| Select content parts | Types de parties de contenu que vous pouvez ajouter à un article. Décochez un type pour le masquer de votre liste de parties de contenu. |

Les champs de mot de passe disposent d'un bouton **Afficher le mot de passe** qui révèle le texte saisi.

:::note
Changer votre mot de passe envoie un e-mail de confirmation à l'adresse du compte.
:::

## Langues du backend {/* #backend-languages */}
La liste déroulante **Langue** propose les mêmes langues du backend que la page de connexion : 47 langues issues des dossiers sous `include/inc_lang/backend/`, chacune affichée avec son nom natif. Voir [Se connecter au backend](../../getting-started/02-login.md#backend-languages) pour la liste complète avec les codes et les noms anglais.

| Code | Libellé déroulant | Nom anglais | Code | Libellé déroulant | Nom anglais | Code | Libellé déroulant | Nom anglais |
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

## Sélectionner des parties de contenu {/* #select-content-parts */}
La grille de cases à cocher **Sélectionner l'élément de contenu** liste chaque type de partie de contenu. Un type coché est proposé lorsque vous ajoutez une partie de contenu à un article. Les types que votre compte n'est pas autorisé à utiliser sont affichés désactivés et ne peuvent pas être cochés.

:::note
Le profil ne change pas les appartenances aux groupes, les droits d'administration ni les permissions des niveaux de structure. Demandez ces changements à un administrateur.
:::

## Authentification à deux facteurs {/* #two-factor-authentication */}
La carte **Authentification à deux facteurs (2FA)** protège votre compte à la connexion avec un code supplémentaire à 6 chiffres d'une application d'authentification telle que Google Authenticator, 1Password ou Bitwarden.

### Activer la 2FA {/* #enable-2fa */}
1. Dans la carte 2FA, passez à l'étape **1. Scan QR Code with Authenticator App** : scannez le code QR avec votre application d'authentification, ou saisissez la clé secrète manuellement.
2. À l'étape **2. Enter Verification Code**, saisissez le **Code à 6 chiffres** de votre application d'authentification.
3. Cliquez sur **Confirmer & activer le 2FA**.
4. La carte affiche **Codes de récupération de secours** avec huit codes à usage unique. Conservez les codes en lieu sûr, ou utilisez **Copy Codes** pour les copier. Les codes ne sont affichés que cette seule fois.

:::warning
Chaque code de récupération de secours fonctionne une fois. Si vous perdez l'accès à votre appareil d'authentification, connectez-vous avec un code de récupération de secours.
:::

### Désactiver la 2FA {/* #disable-2fa */}
1. Dans la carte 2FA, saisissez votre **Mot de passe actuel** dans le champ avec l'espace réservé **Saisissez votre mot de passe actuel pour désactiver**.
2. Cliquez sur **Désactiver le 2FA**.
3. Un message de réussite confirme que l'authentification à deux facteurs a été désactivée. Les codes de secours stockés sont effacés et le formulaire de configuration réapparaît.

:::note
Lorsque la 2FA est activée, la carte affiche un badge vert **Activé** et le nombre de codes de récupération de secours encore disponibles.
:::

## Étapes suivantes {/* #next-steps */}
- Se connecter avec votre compte : [Se connecter au backend](../../getting-started/02-login.md).
- Choisir les parties de contenu avec lesquelles vous travaillez : [Parties de contenu](../content-parts/index.md).
- Ajouter une partie de contenu à un article : [Modifier et publier un article](../articles/02-edit-and-publish.md).
- Changer l'éditeur utilisé pour les parties de contenu : [HTML WYSIWYG](../content-parts/03-wysiwyg-html.md).
