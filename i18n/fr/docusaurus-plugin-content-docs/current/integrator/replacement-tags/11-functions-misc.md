---
title: Fonctions et balises diverses
description: Regroupe les balises de liste d'articles, de liens apparentés et de mots-clés, d'inclusion d'URL externe, de fil d'Ariane, de navigation, de recherche, de blocs de langue et d'autres balises de portée page.
sidebar_position: 11
---

# Fonctions et balises diverses

Cette page regroupe les balises de remplacement hors des groupes qui ont des pages dédiées. Toutes s'exécutent dans la cascade tardive, après [SHOW_CONTENT](04-show-content.md) et la navigation.

## NEW et RELATED {/* #new-and-related */}

### `{NEW:max[:category]}` {/* #newmaxcategory */}

Liste les articles les plus récents de l'installation ou d'une catégorie.

| # | Paramètre | Valeur par défaut | Description |
| - | --------- | ------- | ----------- |
| 1 | `max` | — | Nombre maximal de liens ; `0` liste sans limite. |
| 2 | `category` | *(vide)* | ID de niveau de structure pour restreindre la liste. |

La sortie provient des valeurs par défaut du modèle `news` : enveloppe `before` (`<div class="news">`) et `after`, par lien `link_before` (`<p>`) et `link_after` (`</p>`), `link_symbol`, `link_target` facultatifs, titre coupé à `link_length` avec `cut_title_add`, et — lorsque `date_format` est défini — un préfixe de date entouré par `date_before` et `date_after` (`<span class="datelink">…</span>`, séparateur ` - `). Le tri suit le paramètre `sort_by` de `news` : `cdate` (création), `ldate` (date live), `kdate` (date kill), sinon la date de modification. Les articles sans lien read-more sont ignorés ; les articles redirigés pointent vers leur cible de redirection.

### `{RELATED:max}` et `{RELATED:max:keywords}` {/* #relatedmax-and-relatedmaxkeywords */}

Liste les articles dont le champ de mots-clés correspond.

| # | Paramètre | Valeur par défaut | Description |
| - | --------- | ------- | ----------- |
| 1 | `max` | — | Nombre maximal de liens ; `0` sans limite. |
| 2 | `keywords` | mots-clés de l'article courant | Liste séparée par des virgules ; `ALLKEYWORDS` s'étend en collection de mots-clés de la page ; un `-` initial exclut un mot-clé ; les mots-clés de moins de 3 caractères sont écartés. |

La correspondance est `LIKE %KEY%` sur chaque mot-clé ; le mode visible, la suppression et la fenêtre live/kill s'appliquent, l'article courant est exclu. La sortie utilise les valeurs par défaut du modèle `related` : enveloppe, préfixe et suffixe de lien, symbole, cible, titre coupé — de façon analogue à `{NEW}`. Le tri suit le paramètre `sort_by` de `related` : `title_asc`/`title_desc`, `ldate_asc`/`ldate_desc`, `kdate_asc`/`kdate_desc`, `cdate_asc`/`cdate_desc`, par défaut la date de modification décroissante.

## `{KEYWORD:keyword[,keyword]}` {/* #keywordkeywordkeyword */}

Fait correspondre les articles dont le champ de mots-clés contient les marqueurs `*keyword*` et retourne un lien. Un article correspondant est rendu comme un seul lien dont le texte est la liste de mots-clés. Plusieurs correspondances rendent le mot-clé en texte brut suivi d'une paire de crochets avec des liens numérotés séparés par des barres verticales : `Keyword [1|2]`. Aucune correspondance rend les mots-clés en texte. La sortie est enveloppée par les valeurs par défaut de modèle `keyword_before` et `keyword_after` de `article`.

## `{BROWSE:UP:text}`, `{BROWSE:NEXT:text:flag}` et `{BROWSE:PREV:text:flag}` {/* #browseuptext-browsenexttextflag-and-browseprevtextflag */}

| Balise | Comportement | Indicateur |
| --- | -------- | ---- |
| `{BROWSE:UP:text}` | Lien vers le niveau de structure parent. | — |
| `{BROWSE:NEXT:text:flag}` | Lien vers l'article suivant du niveau courant. | `1` continue dans les sous-niveaux puis vers le niveau suivant de la même profondeur parente. |
| `{BROWSE:PREV:text:flag}` | Lien vers l'article précédent du niveau courant. | Même comportement de continuation. |

Le paramètre `text` est le texte du lien (`UP`, `NEXT`, `PREV` lorsqu'il est vide). Lorsqu'aucune cible n'existe, le texte est rendu en texte brut ; avec une cible, il devient un élément `a`. Les niveaux masqués sans alias utilisent des URL d'ID de niveau.

## `{URL:address [CACHE=seconds]}` {/* #urladdress-cacheseconds */}

Les parties `address` et `CACHE=seconds` sont séparées par un espace. Inclut une page HTML externe — mais uniquement la partie entre les balises de début et de fin `body`. Les attributs relatifs `href`, `src` et `action` deviennent absolus. Le balisage est filtré par une liste blanche qui supprime les scripts, les styles, les gestionnaires d'événements, les éléments inconnus et les URL non sûres, préfixe toutes les valeurs `id` par `ext-` pour qu'elles ne puissent pas écraser les ID propres à la mise en page, et autorise `target` (`_blank`, `_self`, `_parent`, `_top`). D'autres attributs tels que `data-*` sont retirés, le jeu de caractères est converti vers celui de l'installation, et les marqueurs PHP sont échappés pour HTML avant insertion.

```
{URL:https://example.com/news.html CACHE=3600}
```

Avec `CACHE=seconds`, le contenu est stocké dans le dossier de stockage temporaire et réutilisé jusqu'à l'expiration du délai. Le chargement distant n'écrit aucun contenu lorsque la requête échoue. Ne confondez pas cela avec le champ URL simple des modèles de parties de contenu de téléchargement.

## `{BREADCRUMB}` {/* #breadcrumb */}

Rend le chemin des niveaux de structure depuis le niveau courant jusqu'à la racine.

| # | Paramètre | Valeur par défaut | Description |
| - | --------- | ------- | ----------- |
| 1 | `end level` | `0` | ID de niveau où le chemin s'arrête (inclus). Une valeur négative ne s'arrête jamais tôt et remonte jusqu'à la racine. |
| 2 | `category only` | `0` | `1` omet le titre de l'article — sans lui, les pages d'article nomment l'article après le chemin. |

Sortie : noms de niveau dans l'ordre du chemin. La position courante est aussi liée, avec la classe `breadcrumb-active`, sauf si le paramètre de fil d'Ariane du niveau désactive les liens ; les règles des niveaux masqués et le paramètre de fil d'Ariane de chaque niveau décident si un niveau apparaît et s'il est lié. La partie active porte le préfixe et le suffixe actifs du fil d'Ariane (par défaut `<strong aria-current="page">`), les entrées sans lien sont enveloppées par le préfixe et le suffixe sans lien du fil d'Ariane, et les parties sont séparées par la valeur par défaut du modèle d'espacement du fil d'Ariane (par défaut ` <span class="breadcrumb-spacer">&gt;</span> `).

## Espaces réservés du formulaire de recherche {/* #search-form-placeholders */}

Le formulaire de la partie de contenu recherche utilise des espaces réservés obscurcis que la cascade réécrit tardivement :

| Espace réservé | Remplacé par |
| ----------- | ----------- |
| `###search_input_field###` | `search_input_field` — le vrai nom du champ. |
| `###search_input_value###` | Mots recherchés courants issus de la requête, attribut value du champ. |
| `###search_input_action:<article id>###` | URL de l'article qui contient la partie de contenu recherche ; ne se résout que tant que cet article existe et est actif. |

La mise en évidence des résultats de recherche fonctionne avec les marqueurs `<!--SEARCH_HIGHLIGHT_START//-->` et `<!--SEARCH_HIGHLIGHT_END//-->` — avec un paramètre GET `highlight`, le texte entre eux est enveloppé par le balisage de mise en évidence configuré, sinon les marqueurs sont supprimés.

## Blocs de langue et @@Text@@ {/* #language-blocks-and-text */}

| Balise | Description |
| --- | ----------- |
| `[LANG:xx]…[/LANG:xx]` | Balisage de division par langue, conservé pour la langue active du frontend avec `lang_parse` activé ; la forme héritée `[xx]…[/xx]` fonctionne aussi. |
| `@@Text@@` | Substitution i18n, appliquée lorsque `i18n_parse` est activé ; les jetons sont stockés par langue du frontend dans le dossier de langue des modèles. |

:::note
Depuis la version 2.0, un jeton `@@Text@@` dépassant `i18n_token_max_length` caractères ou contenant des caractères de contrôle est rendu en texte brut et n'est pas écrit dans le fichier de langue. Un fichier de langue dépassant `i18n_lang_file_max_size` cesse de recevoir de nouvelles entrées.
:::

Exemple de bloc de langue :

```html
[LANG:en]Read more[/LANG:en]
[LANG:de]Weiterlesen[/LANG:de]
[en]Read more[/en]
[de]Weiterlesen[/de]
```

## `[comment]` et commentaires HTML en ligne {/* #comment-and-inline-html-comments */}

`[comment]…[/comment]` supprime tout ce qui se trouve entre les balises au chargement du modèle et comme première étape de l'analyse du modèle, avant l'exécution des balises de remplacement globales, il peut donc contenir des explications ou masquer du balisage et des balises sans les rendre ni analyser quoi que ce soit à l'intérieur. Les balises ne tiennent pas compte de la casse et les blocs imbriqués sont pris en charge ; un `[comment]` non fermé reste inchangé.

```
[comment]Draft section kept out of the rendered page[/comment]
```

Les jeux de modèles fournis et les modèles de parties de contenu utilisent `[comment]<!-- … -->[/comment]` pour les commentaires explicatifs tandis que les commentaires de structure et de paramètres restent des commentaires HTML ; les délimiteurs de commentaire internes gardent la sortie brute du modèle commentée si elle est rendue hors de phpwcms. Les commentaires HTML en ligne ordinaires (`<!-- … -->`) sont résolus (supprimés) du contenu rendu à la fin de la cascade de remplacement. Les commentaires utilisés pour la structure ou les paramètres du modèle sont préservés : marqueurs de section (`<!--NAME_START//-->` / `<!--NAME_END//-->`), commentaires d'injection dans l'en-tête (`<!-- JS: … -->`, `<!-- CSS: … -->`), `<!--TWITTER:…-->`, `<!-- RENDER_SHOP_PAGETITLE:…-->`, conditions d'appareil (`<!--if:…-->`, `<!--!if:…-->`), commentaires conditionnels IE et directives SSI (`<!--#…-->`).

## Autres balises de portée page {/* #other-page-wide-tags */}

| Balise | Description |
| --- | ----------- |
| `{CURRENT_URL}` | URL absolue de la page ; seul le modèle de mise en page d'impression/PDF l'applique. |
| `[PRINT]…[/PRINT]` | Lien d'impression, `print=1`, classe `link-print` |
| `[PRINT_PDF]…[/PRINT_PDF]` | Lien PDF, `print=2`, classe `link-print-pdf` ; nécessite la sortie PDF activée et l'addon mPDF facultatif, ou le paramètre de convertisseur externe hérité. |
| `[BACK]…[/BACK]` | Lien de retour dans l'historique du navigateur, classe `link-back` ; le contenu est le texte du lien. |
| `[HTML]…[/HTML]` | Texte interne passé par l'encodage d'entités HTML. |
| `[HTML_SPECIAL]…[/HTML_SPECIAL]` | Texte interne passé par l'échappement HTML. |
| `[IF_CAT:id,id]…[/IF_CAT]` | Conserve le contenu interne lorsque l'ID du niveau courant correspond ; `{IF_CAT_ID}` affiche l'ID correspondant. |
| `[IF_NOTCAT:id,id]…[/IF_NOTCAT]` | Variante négée ; `{IF_NOTCAT_ID}` affiche l'ID du niveau courant. |
| `[LEVEL<n>_ID]…[/LEVEL<n>_ID]` | Balise de garde de niveau ; `{LEVEL<n>_ID}` se résout en ID de niveau à la profondeur `n` (racine = 0). |
| `{LAZY_LOADING}` | Attribut de chargement différé, voir [balises de site](03-site.md). |
| `{RSSIMG}` | Icône RSS, voir [RSS](10-rss.md). |
| `{PHPWCMS_RESIZE_IMAGE}` | Chemin de redimensionnement d'image, voir [balises de site](03-site.md). |
| `{GT:style}text{/GT}` | Obsolète : enveloppe le texte dans un élément avec la classe `gt-style` ; rendu uniquement lorsque l'option du module de traduction Google est activée. |

## Exemples {/* #examples */}

```
{BREADCRUMB}
{BROWSE:NEXT:Next article:1}
[LANG:en]Read more[/LANG:en]
@@read_more@@
```

:::note
- La documentation plus ancienne liste d'autres balises de ce groupe qui n'ont aucun gestionnaire dans phpwcms 2.x : `{COUNT_*}`, `{VERSION}`, `{CACHE_*}` et `{EMAIL_*}`. Les balises d'image `{RANDOM:…}`, `{RANDOM_GIF}`, `{RANDOM_JPEG}` et `{RANDOM_PNG}` n'existent que lorsque le mode obsolète est activé.
- Les champs de pagination de liste d'articles `{PREV}`, `{NEXT}` et `{NAVI}` sont décrits dans [balises d'article](05-article.md).
:::

## Voir aussi {/* #see-also */}

- [Présentation des balises de remplacement](01-overview.md)
- [Balises de site et de serveur](03-site.md)
- [SHOW_CONTENT](04-show-content.md)
- [Date et heure](08-date-time.md)
