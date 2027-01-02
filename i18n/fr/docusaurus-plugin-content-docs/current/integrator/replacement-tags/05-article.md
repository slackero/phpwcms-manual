---
title: Balises d'article
description: Résout les valeurs de niveau d'article telles que l'auteur, la catégorie et les dates, et liste les champs du modèle de résumé d'article.
sidebar_position: 5
---

# Balises d'article

Lorsque la requête affiche un article, phpwcms stocke les données de l'article dans le contexte de la page et ajoute une passe propre à l'article à la cascade de remplacement. Les balises ci-dessous se résolvent sur toute la page — modèle de mise en page, code d'en-tête et de pied de page, et sortie des parties de contenu.

## Syntaxe {/* #syntax */}

```
{AUTHOR}
{CATEGORY}
{DATE_ARTICLE}
{TIME_ARTICLE}
{CURRENT_ARTICLEID}
{CURRENT_CATEGORYID}
```

## Balises {/* #tags */}

| Balise | Valeur par défaut | Description |
| --- | ------- | ----------- |
| `{AUTHOR}` | auteur de l'article | Nom de l'auteur de l'article affiché, à encadrer par `[AUTHOR]…[/AUTHOR]` ; vide en mode liste. |
| `{CATEGORY}` | nom du niveau courant | Nom du niveau de structure de l'article en vue article, nom du niveau courant en mode liste. |
| `{DATE_ARTICLE}` | — | Date de l'article formatée avec la valeur par défaut du modèle de date d'article ; voir [balises de date](08-date-time.md). |
| `{TIME_ARTICLE}` | — | Heure de l'article formatée avec la valeur par défaut du modèle d'heure courte. |
| `{CURRENT_ARTICLEID}` | `0` | ID numérique de l'article en cours de rendu, `0` sur les pages de niveau. |
| `{CURRENT_CATEGORYID}` | `0` | ID numérique du niveau de structure courant. |

En mode liste sans vue de détail d'article, `{AUTHOR}` s'affiche vide et les balises de date reviennent à l'heure courante.

Les sections suivent le schéma de garde standard : `[AUTHOR]…[/AUTHOR]` conserve le contenu uniquement lorsque la valeur existe, `[AUTHOR_ELSE]…[/AUTHOR_ELSE]` le conserve sinon.

## Champs de date de l'article {/* #date-fields-of-the-article */}

La passe paramétrique de date reçoit la date de l'article plus les dates live et kill de l'article affiché et rend les [balises de date](08-date-time.md) sur toute la page :

```
{DATE:FORMAT}, {NOW:FORMAT}, {LIVEDATE:FORMAT}, {KILLDATE:FORMAT}
```

`[LIVEDATE]…[/LIVEDATE]` et `[KILLDATE]…[/KILLDATE]` conservent leur contenu interne uniquement tant que la date live ou kill est définie, un modèle peut donc masquer une ligne de date pour des articles sans date.

## Champs du modèle de résumé d'article {/* #article-summary-template-fields */}

Le détail de l'article est rendu via le repli du jeu de modèles actif, puis le repli du jeu hérité, ou via un modèle de résumé personnalisé. Le moteur de rendu de détail remplit :

| Champ | Contenu |
| ----- | ------- |
| `{TITLE}` / `{SUB}` | titre et sous-titre de l'article |
| `{SUMMARY}` | texte du résumé, supprimé lorsque l'article masque le résumé |
| `{IMAGE}` | élément `img` de l'image de résumé |
| `{ZOOMIMAGE}` | balisage du lien de zoom lorsque configuré |
| `{IMAGE_URL}`, `{IMAGE_TARGET}` | URL cible de l'image et cible issues des informations de légende |
| `{THUMB_*}` / `{IMAGE_*}` | valeurs de vignette et d'image de zoom (nom, relatif, absolu, largeur, hauteur, extension) |
| `{IMAGE_ID}`, `{IMAGE_HASH}`, `{IMAGE_EXT}` | identité du fichier original |
| `{CAPTION}`, `{CAPTION_SUPPRESS}`, `{ALT}`, `{IMAGE_TITLE}`, `{COPYRIGHT}` | valeurs de légende issues des informations du fichier |
| `{EDITOR}` | nom de l'auteur |
| `{MORE}` | une seule espace lorsque l'article a un lien read-more |
| `{CLASS}` | classe CSS issue des mots-clés `*CSS-class*` et des métadonnées d'article |
| `[SYSTEM]…[/SYSTEM]` | parties de contenu du bloc `SYSTEM` de l'article |

Le rendu de liste utilisé par [SHOW_CONTENT](04-show-content.md) ajoute des champs : résumé limité en mots `{SUMMARY:n}`, `{CATEGORYID}`, `{ARTICLELINK}` et `{TARGET}`, `{ARTICLEID}`, `{MORE}` comme balisage read-more complet, et `{SPACE}` entre les entrées.

La navigation de liste d'articles est une chaîne de modèle séparée placée en haut ou en bas de la liste ; à l'intérieur, `{PREV:TEXT}`, `{NEXT:TEXT}`, `{NAVI:123}` ou `{NAVI:1-3}` construisent les liens de page et `{POS}` indique si elle se trouve en haut ou en bas. Les détails de la pagination analogue des parties de contenu se trouvent dans [pagination des parties de contenu](06-cp-paginate.md).

## Titre de page {/* #page-title */}

Pour la vue article, phpwcms construit le titre de page à partir de trois parties : titre de mise en page, nom du niveau de l'article et titre de l'article. Elles fusionnent dans l'ordre configuré par `layout_title_order` (`0` à `14`, par défaut `0` = titre de mise en page, niveau, article), jointes par `layout_title_spacer` (par défaut ` | `). Un titre personnalisé défini pour l'article ou le niveau remplace le titre composé. Voir [balises meta et d'en-tête](07-meta.md).

## Exemples {/* #examples */}

Afficher la ligne d'auteur uniquement lorsqu'un auteur existe :

```
[AUTHOR]<p class="author">Author: {AUTHOR}</p>[/AUTHOR]
[AUTHOR_ELSE]<p class="author">Editorial team</p>[/AUTHOR_ELSE]
```

Afficher le nom du niveau et une date d'article formatée :

```
{CATEGORY} — {DATE_ARTICLE}
```

:::note
- Les variantes `{ARTICLE:FIELD}` connues de la documentation plus ancienne n'existent pas dans phpwcms 2.x. Les champs d'article atteignent les modèles via les champs de modèle de résumé ci-dessus, ou via les valeurs meta de l'article — description et mots-clés — décrites dans [balises meta et d'en-tête](07-meta.md).
- Les balises de date sont résolues sur toute la page, vous pouvez donc placer `{DATE_ARTICLE}` et `{TIME_ARTICLE}` aussi dans le modèle de mise en page.
:::

## Voir aussi {/* #see-also */}

- [SHOW_CONTENT](04-show-content.md)
- [Balises meta et d'en-tête](07-meta.md)
- [Date et heure](08-date-time.md)
- [Présentation des balises de remplacement](01-overview.md)
