---
title: RSS
description: Documente la balise de remplacement d'icône RSS et le balisage de lien de flux pour les modèles du frontend.
sidebar_position: 10
---

# RSS

phpwcms sert les flux depuis son point de terminaison de flux, et la couche de modèle propose la balise d'icône RSS plus le balisage de lien de flux.

## Syntaxe {/* #syntax */}

```
{RSSIMG}
[RSS 1]Feed title[/RSS]
```

## Balises {/* #tags */}

| Balise | Valeur par défaut | Description |
| --- | ------- | ----------- |
| `{RSSIMG}` | icône de flux SVG en ligne | Remplacée par la valeur par défaut du modèle d'image RSS. La valeur par défaut est une icône de flux SVG en ligne (`width="14" height="14"`, remplissage `#fd7e14`). |
| `[RSS id]…[/RSS]` | — | Balisage de texte qui devient un lien vers `feeds.php?feed=<id>` ; le texte interne est le libellé du lien. |

## `{RSSIMG}` {/* #rssimg */}

```
{RSSIMG}
```

Remplacez la valeur par défaut du modèle d'image RSS dans un fichier de remplacement des valeurs par défaut de modèle pour placer votre propre balisage d'icône. `{RSSIMG}` est résolue dans le bloc de cascade tardif avec les autres balises globales (`{RELATED}`, `{NEW}`, `{KEYWORD}`, `{URL}` et `{BROWSE}`), après les espaces réservés du formulaire de recherche.

```html
<a href="{SITE}feeds.php?feed=1" title="RSS feed">{RSSIMG}</a>
```

## Balisage de lien de flux {/* #feed-link-markup */}

La couche de balisage de texte convertit le motif ci-dessous en lien vers `feeds.php?feed=<id>` :

```
[RSS 1]Feed title[/RSS]
```

```html
<a href="feeds.php?feed=1" target="_blank" rel="noopener noreferrer" class="link-rss">Feed title</a>
```

La classe de lien provient de la valeur par défaut du modèle de classe `link-rss` (`link-rss` par défaut). Les ID de flux et leurs définitions proviennent du fichier de configuration des flux.

## Exemples {/* #examples */}

Lier un flux avec l'icône fournie :

```html
<ul class="feeds"><li><a href="{SITE}feeds.php?feed=1">{RSSIMG} News feed</a></li></ul>
```

Utiliser la forme de balisage de texte dans une partie de contenu :

```
[RSS 1]Subscribe to the news feed[/RSS]
```

## Modèle de liste de flux (partie de contenu 22) {/* #feed-listing-template-content-part-22 */}

La partie de contenu d'import de flux RSS fournit ses propres champs de modèle, résolus dans cette partie de contenu — `{FEEDINFO}`, `{ITEMS}`, `{TITLE}`, `{SUBTITLE}`, `{ATTR_CLASS}`, `{ATTR_ID}` et les champs d'entrée à l'intérieur de `{ITEMS}`. Ils appartiennent à la référence de la partie de contenu, pas à la cascade globale des balises.

La partie de contenu news enveloppe sa sortie dans `[NEWS_ENTRIES]…[/NEWS_ENTRIES]` pour la même raison.

:::note
- `{RSS_TITLE}`, `{RSS_DESCRIPTION}` et d'autres balises de remplacement par flux de la documentation plus ancienne n'ont aucun gestionnaire dans phpwcms 2.x. Générez les pages de flux via le point de terminaison de flux ou un script de rendu du frontend.
- `{RSSIMG}` est aussi listée parmi les [balises de site et de serveur](03-site.md) globales.
- Les balises de recherche et de navigation partagent le même emplacement de cascade ; voir [fonctions et balises diverses](11-functions-misc.md).
:::

## Voir aussi {/* #see-also */}

- [Balises de site et de serveur](03-site.md)
- [Fonctions et balises diverses](11-functions-misc.md)
- [Présentation des balises de remplacement](01-overview.md)
- [Partie de contenu Flux RSS](../../editor/content-parts/22-rss-feed.md)
