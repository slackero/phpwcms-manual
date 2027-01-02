---
title: Système de modèles
description: Découvrez comment phpwcms assemble les pages du frontend à partir des modèles de mise en page, des mises en page, des jeux de modèles et des modèles de parties de contenu.
sidebar_position: 1
---

# Système de modèles

phpwcms sépare la mise en page du contenu. Chaque page du frontend est assemblée à partir d'un modèle de mise en page, d'une mise en page et des modèles des parties de contenu de la page.

![Vue d'ensemble des modèles dans le backend phpwcms](/img/manual/fr/template-system/01-templates.webp)

## Éléments constitutifs {/* #building-blocks */}

| Élément | Rôle | Géré dans |
| --- | --- | --- |
| Modèle de mise en page | Contient le squelette HTML, les textes de bloc, le CSS, le JavaScript et les paramètres de suivi | **Design** → **Gabarits** |
| Mise en page | Définit comment les blocs sont assemblés et la largeur ou le style de chaque bloc | **Design** → **Mise en page** |
| Jeu de modèles | Fournit des modèles de repli et du CSS/JS de framework pour tout un modèle de mise en page | Sélecteur **Ensemble de gabarits** dans le modèle de mise en page |
| Modèle de partie de contenu | Contrôle le balisage d'une partie de contenu | Sélecteur de modèle dans la boîte de dialogue de la partie de contenu |

Un modèle de mise en page et une mise en page sont tous deux obligatoires. S'il n'existe aucune mise en page, le frontend ne peut pas assembler la page.

## Comment une page est assemblée {/* #how-a-page-is-assembled */}

1. Le niveau de structure ouvre un article.
2. Le modèle de mise en page fournit les textes de bloc pour header, main, left, right, footer, les blocs personnalisés et le bloc d'erreur.
3. Les textes de bloc contiennent des balises de mise en page telles que `{HEADER}`, `{LEFT}`, `{CONTENT}`, `{RIGHT}` et `{FOOTER}`.
4. Les parties de contenu affectées à un bloc arrivent à la balise correspondante.
5. Chaque partie de contenu est rendue via son modèle de partie de contenu sélectionné.
6. La mise en page décide du mode de rendu et des dimensions des blocs autour des textes de bloc.

L'affectation de bloc d'une partie de contenu utilise le sélecteur de bloc de la boîte de dialogue de la partie de contenu. Les noms réservés `CONTENT`, `LEFT`, `RIGHT`, `HEADER`, `FOOTER`, `CPSET` et `SYSTEM` ne peuvent pas être utilisés comme noms de bloc personnalisé.

## Modèle de mise en page et mise en page {/* #layout-template-and-page-layout */}

Le modèle de mise en page contient les textes de bloc modifiables. Vous écrivez les extensions d'en-tête HTML et le contenu des blocs header, main, left, right, footer et error dans l'éditeur de modèles.

La mise en page contient les règles d'assemblage. Elle sélectionne un rendu custom, table ou div et stocke les largeurs, couleurs, arrière-plans et classes par bloc. En mode de rendu custom, les textes de bloc sont affichés tels quels. En modes table et div, la mise en page enveloppe les blocs dans une structure de colonnes fixe.

## Où se trouvent les modèles {/* #where-templates-live */}

Tous les modèles se trouvent sous le répertoire `template/` de l'installation :

| Emplacement | Contenu |
| --- | --- |
| `template/sets/<slug>/` | Jeux de modèles autonomes avec `tmpl/`, `custom/`, `css/`, `js/`, `img/`, `vendor/` et `module/` facultatif |
| `template/inc_cntpart/<type>/` | Modèles de parties de contenu du site ; les fichiers ici l'emportent sur les fichiers de jeu |
| `template/inc_settings/template_default/` | Fichiers de remplacement pour les valeurs par défaut des modèles |
| `template/inc_cntpart/template-sections/` | Fichiers texte qui peuvent remplacer les textes de bloc dans le modèle de mise en page |
| `template/inc_css/` | Feuilles de style sélectionnables dans le modèle de mise en page |
| `template/inc_js/` | Scripts frontend propres au site |
| `template/inc_script/frontend_init/`, `template/inc_script/frontend_render/` | Scripts de hook du frontend |
| `template/lib/` | Bibliothèques regroupées pour le balisage des modèles |

Les répertoires du site tels que `template/inc_cntpart/` et `template/inc_settings/template_default/` restent en dehors des jeux de modèles. Vos personnalisations survivent aux mises à jour des jeux.

## Jeux de modèles et replis {/* #template-sets-and-fallbacks */}

Chaque modèle de mise en page sélectionne un jeu de modèles. Le jeu fournit les ressources de framework et les modèles de repli pour les parties de contenu qui n'ont pas de modèle explicite.

L'ordre de repli pour un modèle de partie de contenu est :

1. Le modèle sélectionné : un nom qualifié par jeu `<set>:<name>` se résout vers `custom/cntpart/<type>/<name>` de ce jeu. Un nom non qualifié se résout vers `template/inc_cntpart/<type>/<name>`, puis vers `custom/cntpart/<type>/<name>` du jeu actif.
2. Le repli du jeu actif `custom/tmpl/<name>.tmpl`, puis `tmpl/<name>.tmpl`.
3. Le repli du jeu hérité `sets/legacy/custom/tmpl/<name>.tmpl`, puis `sets/legacy/tmpl/<name>.tmpl`.
4. Le balisage minimal intégré du moteur de rendu, lorsqu'il en existe un.

Si un niveau de structure n'a aucun modèle de mise en page affecté, le modèle marqué par défaut est utilisé. Si le modèle de mise en page ne référence aucune mise en page, la mise en page marquée par défaut est utilisée.

## Jeu de modèles par défaut {/* #default-template-set */}

Le jeu par défaut est `bootstrap-5`. Il regroupe Bootstrap 5 et Bootstrap Icons et fournit des modèles de repli pour toutes les parties de contenu.

Le jeu `legacy` contient les modèles de repli d'origine sans ressources de framework. Les modèles de mise en page existants sans jeu sélectionné se résolvent vers `legacy`.

Les installations neuves créent des modèles de mise en page à partir des préréglages de mise en page des jeux sélectionnés lors de l'installation. Les préréglages `Full width`, `Left sidebar` et `Right sidebar` couvrent les mises en page courantes.

## Vérifier l'affectation d'une page {/* #check-the-assignment-of-a-page */}

1. Ouvrez **Design** → **Mise en page** et vérifiez qu'une mise en page par défaut existe.
2. Ouvrez **Design** → **Gabarits** et sélectionnez le modèle de mise en page.
3. Vérifiez les champs **Mise en page** et **Ensemble de gabarits**.
4. Ouvrez le niveau de structure et vérifiez le modèle sélectionné.
5. Ouvrez un article et vérifiez le bloc et le modèle de chaque partie de contenu.

## Pages liées {/* #related-pages */}

- [Mise en page](02-layout-templates.md)
- [Jeux de modèles](03-template-sets.md)
- [Valeurs par défaut des modèles](04-template-defaults.md) — `$template_default`, fichiers de remplacement et tableau des paramètres
- [Éditeur de modèles](../template-editor/01-template-editor.md)
- [Balises de mise en page](../layout-tags/01-layout-tags.md)
