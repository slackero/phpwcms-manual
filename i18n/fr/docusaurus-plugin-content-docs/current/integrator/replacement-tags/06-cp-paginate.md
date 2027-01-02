---
title: Pagination des parties de contenu
description: Divise un article en pages avec les balises de pagination des parties de contenu et les options de menu.
sidebar_position: 6
---

# Pagination des parties de contenu

La pagination des parties de contenu transforme un article en plusieurs pages : chaque partie de contenu appartient à une page de pagination, et le lecteur navigue avec des liens numérotés ou des liens précédent/suivant. Les balises ci-dessous ne s'affichent que lorsque l'article utilise la pagination ; lorsque l'article n'a pas de deuxième page, toute la section `CP_PAGINATE` du modèle est supprimée.

## Syntaxe {/* #syntax */}

```
{CP_PAGINATE}
{CP_PAGINATE_PREV}
{CP_PAGINATE_NEXT}
{CP_PAGINATE_CLASS}
[CP_PAGINATE_MENU]…[/CP_PAGINATE_MENU]
[CP_PAGINATE_MENU:menu parameters]
```

Placez-les à l'intérieur du modèle de résumé d'article — le repli du jeu de modèles actif, un modèle de résumé personnalisé ou une variante de pagination. Encadrez-les avec les sections crochets correspondantes, par exemple `[CP_PAGINATE_PREV]…{CP_PAGINATE_PREV}…[/CP_PAGINATE_PREV]`, pour que le balisage disparaisse lorsqu'une direction n'existe pas.

## Comment les pages sont collectées {/* #how-pages-are-collected */}

Pour chaque partie de contenu, le backend stocke un numéro de page de pagination et un titre de page facultatif. La page `0` et la page `1` sont la même page ; les parties de contenu sans numéro de pagination lui appartiennent. Le moteur de rendu ne collecte les pages distinctes que parmi les parties de contenu du bloc `CONTENT` qui sont visibles et dans leur fenêtre live/kill. La page demandée arrive dans la partie après le premier tiret de l'ID d'article, `index.php?aid=12-2` affiche donc la page 2 de l'article 12.

Tant qu'une page supérieure à 1 est affichée, le modèle de résumé d'article revient à la variante de pagination lorsqu'elle existe : un modèle de pagination dans le dossier de modèles sélectionné, le repli de pagination du jeu de modèles actif, le repli du jeu hérité, ou sinon un repli intégré avec des liens précédent, suivant et numérotés.

## Balises {/* #tags */}

| Balise | Valeur par défaut | Description |
| --- | ------- | ----------- |
| `{CP_PAGINATE}` | — | Un lien par page, libellé = numéro de page. Classes de lien issues de `cp-paginate-link` et `cp-paginate-link-active`. À encadrer par `[CP_PAGINATE]…[/CP_PAGINATE]`. |
| `{CP_PAGINATE_PREV}` | — | URL absolue de la page précédente, vide sur la page 1. |
| `{CP_PAGINATE_NEXT}` | — | URL absolue de la page suivante, vide sur la dernière page. |
| `{CP_PAGINATE_CLASS}` | — | Valeur de la classe `cp-paginate-link`, commodité pour les modèles hors du rendu de liste standard. |

Les liens numérotés sont construits à partir des attributs du modèle `cp-paginate` : chaque lien est enveloppé par `link-prefix` et `link-suffix`, et son libellé par `value-prefix` et `value-suffix`. La gestion de la page active utilise la classe `cp-paginate-link-active`.

Lorsque les liens suivant/précédent ne sont pas désactivés dans la configuration, le moteur de rendu écrit aussi des éléments `link` `rel="prev"` et `rel="next"` dans l'en-tête du document pour la page courante.

## CP_PAGINATE_MENU {/* #cp_paginate_menu */}

`[CP_PAGINATE_MENU]…[/CP_PAGINATE_MENU]` rend un lien par page en utilisant le titre de page stocké de chaque page comme libellé (repli : numéro de page `#n`). Des paramètres personnalisés remplacent les valeurs par défaut :

```
[CP_PAGINATE_MENU:item_prefix|item_suffix|active_class|hide_active]
```

| # | Paramètre | Valeur par défaut | Description |
| - | --------- | ------- | ----------- |
| 1 | `item_prefix` | `link-prefix` | HTML avant chaque lien d'élément. |
| 2 | `item_suffix` | `link-suffix` | HTML après chaque lien d'élément. |
| 3 | `active_class` | `cp-paginate-link-active` | Classe pour le lien de la page active ; lorsqu'elle est vide, la classe par défaut `cp-paginate-link-active` (`page-link active`) est utilisée. |
| 4 | `hide_active` | `0` | `1` retire la page active du menu au lieu de la marquer. |

Avec des paramètres personnalisés, l'enveloppe externe (`wrap-prefix` et `wrap-suffix`) est supprimée ; sans eux, les valeurs par défaut s'appliquent, le menu est donc rendu comme une liste `<ul class="pagination">` par défaut.

## Exemples {/* #examples */}

Modèle avec balisage par défaut :

```html
[CP_PAGINATE]{CP_PAGINATE}[/CP_PAGINATE]
```

Sortie pour un article de deux pages où la page demandée arrive sous la forme `aid=12-2` :

```html
<li class="page-item"><a href="https://example.com/index.php?news" class="page-link active">1</a></li>
<li class="page-item"><a href="https://example.com/index.php?aid=12-2" class="page-link">2</a></li>
```

Liens précédent et suivant encadrés par des sections :

```html
[CP_PAGINATE_PREV]<a href="{CP_PAGINATE_PREV}" class="page-link">Previous</a>[/CP_PAGINATE_PREV]
[CP_PAGINATE_NEXT]<a href="{CP_PAGINATE_NEXT}" class="page-link">Next</a>[/CP_PAGINATE_NEXT]
```

Menu avec titres de page et page active masquée :

```
[CP_PAGINATE_MENU:<li>|</li>||1]
```

:::note
- La page 1 renvoie vers l'alias de la page — alias de l'article lorsque l'article en a un, sinon alias du niveau, sinon l'ID de l'article ; toutes les autres pages utilisent l'ID de l'article et le numéro de page même lorsque l'article a un alias.
- Les noms de classe et d'attribut par défaut proviennent de la configuration par défaut : classes `page-link`, `page-link active` et `page-link disabled`, et attributs `cp-paginate` `wrap-prefix` (`<ul class="pagination">`), `wrap-suffix` (`</ul>`), `link-prefix` (`<li class="page-item">`), `link-suffix` (`</li>`), avec `value-prefix`, `value-suffix` et `href-disabled` vides. Un modèle peut les remplacer dans son inclusion de valeurs par défaut de modèle.
- Les marqueurs de commentaire `CP_PAGINATE_START` et `CP_PAGINATE_END` autour du bloc de pagination sont supprimés pendant le fonctionnement de la pagination, et la section complète disparaît lorsque l'article n'a pas de pages.
- Le lien canonique de l'article utilise l'URL paginée (`aid=<id>-<page>`) ; voir [balises meta et d'en-tête](07-meta.md).
:::

## Voir aussi {/* #see-also */}

- [Balises d'article](05-article.md)
- [Balises meta et d'en-tête](07-meta.md)
- [Présentation des balises de remplacement](01-overview.md)
