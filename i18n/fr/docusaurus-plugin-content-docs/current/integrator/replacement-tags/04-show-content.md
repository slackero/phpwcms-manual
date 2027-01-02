---
title: SHOW_CONTENT
description: Intègre des résumés d'articles ou des parties de contenu rendues d'autres articles dans la page courante.
sidebar_position: 4
---

# SHOW_CONTENT

`{SHOW_CONTENT}` extrait du contenu rendu dans la page courante : des teasers de résumé d'article complets (modes `AS*`) ou la sortie de parties de contenu isolées (modes `CP*`). Elle est évaluée une fois par page assemblée, le contenu intégré ne peut donc pas contenir un autre `{SHOW_CONTENT}`.

## Syntaxe {/* #syntax */}

```
{SHOW_CONTENT:MODE,id[,id[,...]]}
```

`MODE` sélectionne ce qui est récupéré et le tri ; les valeurs suivantes séparées par des virgules sont des ID d'articles (pour `AS*`) ou des ID de parties de contenu (pour `CP*`).

## Paramètres {/* #parameters */}

| # | Paramètre | Valeur par défaut | Description |
| - | --------- | ------- | ----------- |
| 1 | mode, avec `\|count` ou `\|template` facultatifs | — | Mode issu des tableaux ci-dessous ; la partie avant la première virgule peut porter `\|count` et/ou `\|template` dans les modes `AS`. |
| 2…n | liste d'ID | — | ID d'articles (`AS*`) ou ID de parties de contenu (`CP*`). Les entrées non numériques sont ignorées ; seuls les ID numériques supérieurs à 0 sont chargés. |

Les suffixes `|count` et `|template` s'appliquent aux modes `AS` : `AS|10` limite la sortie à 10 articles, `AS|10|custom.tmpl` nomme aussi un modèle de liste, `AS|custom.tmpl` nomme uniquement le modèle. Un nom de modèle est accepté lorsqu'un modèle de liste portant ce nom existe dans le jeu de modèles actif ou dans les modèles personnalisés, ou lorsqu'il vaut littéralement `default`.

## Modes AS — résumés d'articles {/* #as-modes--article-summaries */}

`AS` retourne des résumés d'articles rendus via un modèle de liste. Suffixes de tri (`L` = live, `K` = kill, `C` = date de modification, `R` = aléatoire, `T` = mot-clé) :

| Mode | Tri | Remarque |
| ---- | ---- | ---- |
| `AS` | pas de tri explicite, ordre des ID donnés | |
| `AS*P` (ajouter `P` à un mode de base) | identique au mode de base | ajoute la priorité de l'article devant la colonne de tri |
| `ASL` / `ASLD` | date live croissante / décroissante | date live |
| `ASK` / `ASKD` | date kill croissante / décroissante | date kill |
| `ASC` / `ASCD` | date de modification croissante / décroissante | date de modification |
| `AST` / `ASTD` | mot-clé croissant / décroissant | mot-clé |
| `ASR` | aléatoire | aléatoire |

### Options de sélection AS {/* #as-selection-options */}

Au lieu d'une liste d'ID, le second paramètre peut être un mot-clé :

```
{SHOW_CONTENT:AS,new}
{SHOW_CONTENT:AS,random}
{SHOW_CONTENT:AS|10,new}
{SHOW_CONTENT:AS,related|AND,keyword1[,keyword2,...]}
```

| Mot-clé | Comportement |
| ------- | -------- |
| `new` (par défaut) | Articles les plus récents, date de création décroissante ; limitez le nombre avec le suffixe `\|count` dans le bloc de mode. |
| `random` | Sélection aléatoire dans l'ensemble correspondant ; même gestion du nombre. |
| `related` | Fait correspondre le champ de mots-clés de l'article à chaque mot-clé suivant ; `\|AND` exige tous les mots-clés, `\|OR` (par défaut) en exige un. L'article courant est exclu automatiquement. |

Toutes les requêtes `AS` excluent automatiquement les articles supprimés, respectent le mode de visibilité et la fenêtre live/kill, et écartent l'ID de l'article courant.

## Modes CP — parties de contenu {/* #cp-modes--content-parts */}

| Mode | Comportement |
| ---- | -------- |
| `CP` | Rend une partie de contenu par son ID de CP. Ignore les parties de contenu affectées aux blocs `CPSET` ou `SYSTEM`. |
| `CPA` | Rend les propres parties de contenu de l'article (ID = ID d'articles), en excluant `CPSET` et `SYSTEM`, dans l'ordre de tri manuel. |
| `CPAD` | Comme `CPA`, en ordre décroissant. |
| `CPS` | Rend une partie de contenu par ID de CP, bloc `SYSTEM` uniquement. |
| `CPAS` / `CPASD` | Comme `CPA`, mais uniquement les parties de contenu du bloc `SYSTEM`, croissant ou décroissant. |

La sortie de partie de contenu relance le moteur de rendu complet de partie de contenu avec l'espacement, le lien supérieur et le lien de modification du frontend que chaque partie de contenu configure. Les parties de contenu alias résolvent leur cible, et les parties de contenu de module ne sont rendues que pendant que le module est actif. Dans les modèles de parties de contenu, vous pouvez afficher l'ID de la partie de contenu avec `{CPID}` ou `[%CPID%]`.

Le contrôle d'accès s'applique : les parties de contenu dont le paramètre de permission refuse l'état de connexion frontend courant sont ignorées.

## Sortie {/* #output */}

La sortie `AS` provient du moteur de rendu de liste de résumés d'articles. Le modèle par défaut lit le repli du jeu de modèles actif, puis le repli du jeu hérité ; le bloc de mode peut nommer un autre modèle. Les champs du modèle :

| Champ | Contenu |
| ----- | ------- |
| `{TITLE}` / `{SUB}` | titre et sous-titre de l'article, encadrés par `[TITLE]`, `[SUB]` |
| `{SUMMARY:n}` | texte du résumé, limité à `n` mots (valeur négative : caractères) |
| `{CATEGORYID}` | ID du niveau de l'article |
| `{CLASS}` | classe de l'article issue des mots-clés `*CSS-class*` et des métadonnées d'article |
| `{IMAGE}` | élément `img` de l'image de liste |
| `{ZOOMIMAGE}` | balisage de zoom ou de popup de lien lorsque configuré |
| `{THUMB_NAME}`, `{THUMB_REL}`, `{THUMB_ABS}`, `{THUMB_WIDTH}`, `{THUMB_HEIGHT}` | valeurs de vignette générées |
| `{IMAGE_NAME}`, `{IMAGE_REL}`, `{IMAGE_ABS}`, `{IMAGE_WIDTH}`, `{IMAGE_HEIGHT}` | valeurs de l'image de zoom |
| `{IMAGE_ID}`, `{IMAGE_HASH}`, `{IMAGE_EXT}` | valeurs du fichier original |
| `{CAPTION}`, `{CAPTION_SUPPRESS}`, `{ALT}`, `{IMAGE_TITLE}`, `{COPYRIGHT}` | parties de légende d'image issues des informations du fichier |
| `{ARTICLELINK}` / `{TARGET}` | cible du lien de l'article, attribut target |
| `{EDITOR}` / `{ARTICLEID}` | nom de l'auteur, ID de l'article |
| `{MORE}` | balisage read-more issu de la valeur par défaut du modèle de lien read-more |
| `{SPACE}` | défini pour chaque entrée après la première |
| `[SYSTEM]…[/SYSTEM]` | rend les parties de contenu du bloc `SYSTEM` de l'article (portée détail ou liste) |
| champs de date | `{DATE:…}`, `{NOW:…}`, `{LIVEDATE:…}`, `{KILLDATE:…}`, voir [balises de date](08-date-time.md) |

Pagination : le moteur de rendu de liste d'articles rend aussi la navigation de liste d'articles lorsque le niveau pagine. Le placement en haut ou en bas de la liste et un nom de balise globale se configurent avec la valeur par défaut du modèle de pagination d'articles ; avec une valeur `rt{RT}`, la navigation est exposée à la page comme balise globale `{RT}`.

## Exemples {/* #examples */}

```
{SHOW_CONTENT:CP,1043}
{SHOW_CONTENT:AS,12,17,42}
{SHOW_CONTENT:ASLD|8,12,17,42}
{SHOW_CONTENT:AS|teaser.tmpl,related|AND,NEWS,SALES}
{SHOW_CONTENT:AS|5,new}
```

:::warning
N'imbriquez pas `{SHOW_CONTENT}` dans le contenu qu'elle intègre ; la balise est résolue une fois par page.
:::

:::tip
Pour la vue de détail d'un seul article, utilisez plutôt les [balises d'article](05-article.md) et les champs du modèle de résumé.
:::

## Voir aussi {/* #see-also */}

- [Balises d'article](05-article.md)
- [NAV_LIST_UL](02-nav-list-ul.md)
- [Date et heure](08-date-time.md)
- [Présentation des balises de remplacement](01-overview.md)
