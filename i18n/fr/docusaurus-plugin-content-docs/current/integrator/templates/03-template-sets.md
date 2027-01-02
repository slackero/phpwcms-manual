---
title: Jeux de modèles
description: Choisissez un jeu de modèles intégré, attribuez-le à un modèle de mise en page et gérez les ressources CSS et JavaScript qu'il fournit.
sidebar_position: 3
---

# Jeux de modèles

Un jeu de modèles regroupe des modèles de repli, des valeurs par défaut de modèles et des ressources de framework pour un framework CSS. Chaque modèle de mise en page sélectionne un jeu de modèles.

Les jeux de modèles sont le moyen par lequel phpwcms 2.x fournit des frontends prêts à l'emploi. Un jeu contient des modèles de repli complets pour chaque partie de contenu, les fichiers CSS et JavaScript du framework avec leurs licences, et des préréglages de mise en page facultatifs. Sur une installation neuve, l'assistant d'installation crée les modèles de mise en page à partir des préréglages des jeux sélectionnés, un nouveau site rend donc des pages stylées sans modifier de modèle. Vos propres modèles l'emportent toujours sur les fichiers de jeu, ce qui garde les personnalisations séparées des fichiers fournis et à l'abri lors des mises à jour.

![Sélecteur de jeu de modèles dans l'éditeur de modèles](/img/manual/fr/template-sets/01-template-sets.webp)

## Jeux de modèles intégrés {/* #built-in-template-sets */}

| Jeu | Framework regroupé | Remarques |
| --- | --- | --- |
| **Bootstrap 5** | Bootstrap 5.3, Bootstrap Icons | Jeu par défaut avec modèles de repli complets |
| **Bootstrap 6** | Bootstrap 6.0 alpha, Bootstrap Icons | Jeu d'aperçu tant que Bootstrap 6 reste en alpha |
| **Tailwind CSS** | Tailwind CSS 4 | Styles utilitaires précompilés |
| **UIkit** | UIkit 3, icônes | Modèles UIkit avec classes `uk-*` |
| **Bulma** | Bulma 1.0 | Modèles de colonnes, cartes et formulaires Bulma |
| **Pico CSS** | Pico CSS 2 | Modèles sémantiques stylés par Pico |
| **Plain** | aucun | Modèles sémantiques sans framework |
| **Legacy** | aucun | Modèles de repli d'origine pour les mises en page existantes |

Le jeu par défaut est Bootstrap 5. Le jeu legacy n'a aucune ressource de framework et n'est pas proposé dans l'assistant d'installation.

## Modèles de mise en page fournis {/* #shipped-layout-templates */}

Sur une installation neuve, l'assistant d'installation crée des modèles de mise en page à partir des préréglages de mise en page de chaque jeu moderne. Avec le jeu par défaut, vous obtenez ces entrées dans **Design** → **Gabarits** :

- **Bootstrap 5 – Full width (Default)**
- **Bootstrap 5 – Left sidebar**
- **Bootstrap 5 – Right sidebar**

Le modèle **Full width** rend uniquement le contenu. **Left sidebar** ajoute une barre latérale gauche avec `{LEFT}`. **Right sidebar** ajoute une barre latérale droite avec `{RIGHT}`.

## Affecter un jeu de modèles {/* #assign-a-template-set */}

1. Ouvrez **Design** → **Gabarits**.
2. Cliquez sur un modèle de mise en page pour le modifier.
3. Sélectionnez le jeu dans le champ **Ensemble de gabarits**.
4. Enregistrez le modèle.

Le jeu sélectionné s'applique à tout le modèle de mise en page, y compris les modèles de parties de contenu explicites et la sortie d'impression ou PDF. Le jeu contrôle aussi les valeurs par défaut des modèles et les modèles de repli utilisés par toutes les pages du modèle.

Les modèles de mise en page existants sans jeu stocké se résolvent vers `legacy`.

## Ressources et bibliothèques de modèles {/* #template-assets-and-libraries */}

Chaque jeu se trouve dans son propre répertoire sous `template/sets/<slug>/` :

| Répertoire | Contenu |
| --- | --- |
| `tmpl/` | Modèles de repli pour les parties de contenu et les fonctionnalités |
| `custom/` | Surcharge de jeu avec variantes et paramètres de parties de contenu sélectionnables |
| `css/` | CSS propre au jeu |
| `js/` | JavaScript propre au jeu |
| `img/` | Images propres au jeu |
| `vendor/` | Fichiers de framework regroupés et licences |
| `module/` | Surcharges de modèles de modules |

Le manifeste du jeu liste les ressources CSS et JS que phpwcms émet dans l'en-tête de la page. Les ressources du jeu se chargent avant le CSS du modèle issu du champ **Fichier css** du modèle de mise en page. Les répertoires `css/`, `js/`, `img/` et `vendor/` sont publics. Les répertoires `tmpl/`, `custom/`, `module/` et les fichiers manifeste PHP sont bloqués à l'accès web direct.

Les modèles référencent les fichiers locaux au jeu avec `{SET}`. Il se résout en chemin du jeu actif sous `template/sets/<slug>/`. L'espace réservé est vide pour le jeu `legacy`.

Les jeux sont autonomes. Ils ne chargent pas de fichiers depuis `template/lib/` ni depuis un CDN.

## Variantes de parties de contenu issues des jeux {/* #content-part-variants-from-sets */}

Chaque jeu fournit des variantes de parties de contenu sélectionnables. Le sélecteur de modèle de partie de contenu les liste avec le préfixe du jeu, par exemple `bootstrap-5:gallery-cards.tmpl`.

| Partie de contenu | Variantes | Jeux |
| --- | --- | --- |
| Images | `gallery-cards.tmpl`, `gallery-grid.tmpl` | Tous les jeux |
| Images spéciales | `gallery-cards.tmpl` | Tous les jeux |
| Liste de fichiers | `cards.tmpl`, `singleline.tmpl` | Tous les jeux |
| FAQ | `cards.tmpl`, `accordion.tmpl` | Tous les jeux |
| Onglets | `pills.tmpl` | Bootstrap 5, Bootstrap 6 |
| Onglets | `accordion.tmpl` | Tailwind, UIkit, Bulma, Pico, Plain, Legacy |

Sélectionner une variante stocke le nom de modèle qualifié par jeu dans la partie de contenu.

## Répertoire des modèles du site {/* #site-template-directory */}

Le répertoire `template/lib/` contient des bibliothèques pour le balisage des modèles hors des jeux :

| Bibliothèque | Rôle |
| --- | --- |
| `bootstrap5/`, `bootstrap-icons/` | CSS Bootstrap et JS de bundle pour les mises en page héritées |
| `jquery/` | Versions et plugins jQuery |
| `glightbox/` | Lightbox pour les galeries d'images |
| `cookieconsent2/`, `cookieconsent3/` | Scripts et thèmes de consentement aux cookies |
| `splide/` | Curseur |
| `simplegmaps/` | Enveloppe Google Maps |
| `video-js/` | Lecteur vidéo |
| `swfobject/` | Contenu Flash hérité |

Ne référencez pas `template/lib/` depuis un jeu. Pour une mise en page moderne, utilisez les ressources fournies par le jeu.

## Changer de jeu de modèles {/* #switch-the-template-set */}

1. Ouvrez **Design** → **Gabarits**.
2. Ouvrez le modèle de mise en page.
3. Sélectionnez le nouveau jeu dans **Ensemble de gabarits**.
4. Enregistrez le modèle.
5. Vérifiez la sortie du frontend pour repérer les liens de framework en double dans le champ **Entête html**.

Lorsque votre modèle de mise en page inclut encore manuellement Bootstrap ou Bootstrap Icons dans le champ **Entête html**, retirez ces liens après avoir sélectionné le jeu Bootstrap 5. Sinon, la page inclut les ressources deux fois.

## Projets associés {/* #related-projects */}

Les frameworks et bibliothèques regroupés sont des projets open source. Leurs fichiers sont livrés sous `template/sets/<slug>/vendor/` avec leurs fichiers de licence.

| Jeu ou bibliothèque | Projet |
| --- | --- |
| **Bootstrap 5**, **Bootstrap 6** | [getbootstrap.com](https://getbootstrap.com/) — Bootstrap 5.3 et aperçu Bootstrap 6 |
| **Bootstrap Icons** | [icons.getbootstrap.com](https://icons.getbootstrap.com/) |
| **Tailwind CSS** | [tailwindcss.com](https://tailwindcss.com/) — Tailwind CSS 4 |
| **UIkit** | [getuikit.com](https://getuikit.com/) — UIkit 3 |
| **Bulma** | [bulma.io](https://bulma.io/) — Bulma 1.0 |
| **Pico CSS** | [picocss.com](https://picocss.com/) — Pico CSS 2 |
| **GLightbox** | [biati-digital.github.io/glightbox](https://biati-digital.github.io/glightbox/) — lightbox pour galeries |
| **jQuery** | [jquery.com](https://jquery.com/) — utilisé par `template/lib/jquery/` et les plugins |
| **Cookie Consent 2 / 3** | [cookieconsent.orestbida.com](https://cookieconsent.orestbida.com/) — bannière de consentement |
| **Splide** | [splidejs.com](https://splidejs.com/) — bibliothèque de curseur |
| **Video.js** | [videojs.com](https://videojs.com/) — lecteur vidéo |
| **SimpleGmaps** | [subzane.github.io/simplegmaps](https://subzane.github.io/simplegmaps/) — enveloppe Google Maps |

La liste complète avec les licences se trouve sur la page **About** du backend et dans le README du dépôt phpwcms. Voir aussi [Structure des répertoires](../../getting-started/08-directory-structure.md) pour l'organisation des dossiers `template/sets/` et `template/lib/`.

## Pages liées {/* #related-pages */}

- [Système de modèles](01-template-system.md)
- [Éditeur de modèles](../template-editor/01-template-editor.md)
- [Structure des répertoires](../../getting-started/08-directory-structure.md)
- [Conseils pour l'intégrateur](../../tips/integrator-tips.md)
