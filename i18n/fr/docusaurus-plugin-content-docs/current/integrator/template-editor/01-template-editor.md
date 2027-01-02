---
title: Éditeur de modèles
description: Modifiez les modèles de mise en page dans le backend phpwcms pour gérer les textes de bloc, les variables de modèle, le CSS, le JavaScript, le suivi et le consentement aux cookies.
sidebar_position: 1
---

# Éditeur de modèles

L'éditeur de modèles modifie un modèle de mise en page. Un modèle de mise en page contient le squelette HTML et les textes de bloc qui enveloppent toutes les pages qui l'utilisent.

![Éditeur de modèles dans le backend phpwcms](/img/manual/fr/template-editor/01-editor.webp)

## Ouvrir l'éditeur de modèles {/* #open-the-template-editor */}

1. Dans le backend, ouvrez **Design** → **Gabarits**.
2. La liste affiche tous les modèles de mise en page.
3. Cliquez sur un nom de modèle pour le modifier, ou cliquez sur **Nouveau** pour ajouter un modèle.
4. L'éditeur affiche les champs du modèle de mise en page sélectionné dans quatre onglets : **Mise en page** (paramètres de base), **Blocs** (textes de bloc), **Entête html** (balisage d'en-tête et bibliothèque JavaScript) et **Tracking & Cookie Consent** (modèles de consentement aux cookies et porte de consentement pour les codes de suivi). Les sections correspondantes ci-dessous suivent cet ordre ; les champs **Tracking** appartiennent à l'onglet **Tracking & Cookie Consent** et sont documentés à côté des paramètres de consentement aux cookies.

## Paramètres de base {/* #base-settings */}

| Champ | Rôle |
| --- | --- |
| **Nom** | Libellé affiché dans la liste des modèles |
| **Par défaut** | Utilisé pour les niveaux de structure sans modèle sélectionné |
| **Mise en page** | Mise en page utilisée pour assembler les blocs |
| **Ensemble de gabarits** | Modèles de repli et ressources de framework issus de `template/sets/<slug>/` |
| **Traiter comme modèle OnePage** | Lie tous les niveaux de structure comme ancres `#<alias>` sur une seule page |
| **Paramètres** | Fichier de `template/inc_settings/template_default/` qui remplace les valeurs par défaut des modèles |
| **Fichier css** | Sélection multiple de fichiers de `template/inc_css/` ; chaque fichier est rendu comme un lien de feuille de style |
| **URL de connexion FE** | Cible de redirection pour les niveaux réservés aux utilisateurs enregistrés ; `{SITE}` est remplacé par l'URL du site |

Changer la mise en page peut changer les blocs disponibles. L'éditeur affiche un avertissement et demande une confirmation lorsqu'il existe des différences concernant les blocs.

## Blocs {/* #blocks */}

L'éditeur affiche une zone de texte de code par bloc : header, main, left, right, footer, le bloc d'erreur et chaque bloc personnalisé défini dans la mise en page liée.

Chaque bloc propose un sélecteur de fichier. Le sélecteur liste les fichiers de `template/inc_cntpart/template-sections/<dir>/`, en utilisant un répertoire par bloc tel que `head/`, `header/`, `main/`, `left/`, `right/`, `footer/` et `error/`. Lorsqu'un fichier est sélectionné, son contenu remplace le contenu de la zone de texte.

Le bloc d'erreur comprend deux sections :

| Section | Contenu |
| --- | --- |
| `[404]…[/404]` | Affiché lorsqu'un 404 a été détecté |
| `[404_ELSE]…[/404_ELSE]` | Affiché lorsque la page est rendue sans contenu |

## Variables de modèle {/* #template-variables */}

Écrivez les balises de mise en page et les balises de sortie de partie de contenu dans les textes de bloc. Les principales balises de bloc sont :

| Balise | Sortie |
| --- | --- |
| `{HEADER}` | Parties de contenu du header |
| `{LEFT}` | Parties de contenu du bloc left |
| `{CONTENT}` | Pile d'articles rendue |
| `{RIGHT}` | Parties de contenu du bloc right |
| `{FOOTER}` | Parties de contenu du footer |
| `{<CUSTOMBLOCK>}` | Parties de contenu d'un bloc personnalisé |

Les textes de bloc acceptent aussi les balises de navigation telles que `{NAV_LIST_UL:…}`, les balises de site telles que `{SITE}` et `{TEMPLATE}`, les balises de date, les conditions et les commentaires d'injection dans l'en-tête. Voir [Balises de mise en page](../layout-tags/01-layout-tags.md) pour la liste complète.

## En-tête HTML et JavaScript {/* #html-head-and-javascript */}

| Champ | Rôle |
| --- | --- |
| **Entête html** | Balisage émis dans l'en-tête de la page tel quel, comme les balises meta, les liens et les scripts |
| **Bibliothèque JS** | Bibliothèque JavaScript de base du modèle |
| **Toujours charger la bibliothèque JS** | Charge la bibliothèque de base sur chaque page |
| **Charger l’API Google** | Charge la bibliothèque JavaScript depuis un CDN lorsqu'il est disponible |
| **Js on load** | Appels JavaScript fusionnés dans le bloc DOM-ready |
| **Charger JavaScript frontal** | Charge toujours `template/inc_js/frontend.js` |

Une valeur de bibliothèque invalide revient à `jquery-3.8-migrate`.

## Suivi {/* #tracking */}

L'éditeur propose des interrupteurs d'activation et des champs d'ID pour Google Analytics avec gtag.js, Google Tag Manager et Matomo ou Piwik.

| Service | Valeurs requises |
| --- | --- |
| Google Analytics | Interrupteur d'activation, **ID de suivi** (espace réservé hérité `UA-XXXXX-Y`), options facultatives d'anonymisation IP et de cookies |
| Google Tag Manager | Interrupteur d'activation et ID de conteneur |
| Matomo / Piwik | Interrupteur d'activation, URL d'hôte sans schéma et ID de site |

Les scripts de suivi ne sont rendus que lorsqu'un ID correspondant est défini.

## Consentement aux cookies {/* #cookie-consent */}

L'éditeur prend en charge deux variantes de consentement. Lorsque les deux sont activées, la version 3 a priorité.

| Groupe | Paramètres |
| --- | --- |
| Version 2 | Textes de message, dismiss, more et de lien, cible de lien et thème |
| Version 3 | Activation, rechargement au changement, textes de bouton et de modale, thème, mise en page de modale et textes par catégorie |

Les catégories de la version 3 sont General, Necessary, Functional, Analytics, Marketing, Social et More. Chaque catégorie a un indicateur actif, un titre et une description. Les traductions se chargent depuis `template/lib/cookieconsent3/lang/<lang>.json` avec repli en anglais.

| Option | Rôle |
| --- | --- |
| **Désactiver le code de suivi sans consentement** | Supprime les scripts de suivi jusqu'à ce que le cookie de consentement avec le nom et la valeur configurés existe. Le rendu des autres scripts n'est pas affecté. |

## Enregistrer, copier et supprimer {/* #save-copy-and-delete */}

1. Cliquez sur **Valider les modifications** pour stocker le modèle de mise en page.
2. L'éditeur met à jour le cache du backend, les vues de liste et les formulaires de structure voient donc le changement immédiatement.
3. Utilisez **Copier le gabarit** pour créer un nouveau modèle avec les mêmes paramètres.
4. Supprimez un modèle de mise en page depuis la liste des modèles.

L'éditeur de modèles fusionne les valeurs stockées avec les valeurs par défaut courantes au chargement. Les nouvelles options ajoutées par une mise à jour de phpwcms restent disponibles pour les anciens modèles.

## Pages liées {/* #related-pages */}

- [Système de modèles](../templates/01-template-system.md)
- [Mise en page](../templates/02-layout-templates.md)
- [Balises de mise en page](../layout-tags/01-layout-tags.md)
