---
title: Balises de remplacement
description: Explique ce que sont les balises de remplacement, où elles fonctionnent et comment les groupes de balises sont organisés.
sidebar_position: 1
---

# Balises de remplacement

Les balises de remplacement sont des marqueurs `{NAME}` ou `{NAME:parameter}` que phpwcms résout en HTML, texte ou valeurs générés. Elles constituent la couche du développeur de modèle entre le contenu brut et la page finale. phpwcms les résout tard dans la requête, après le rendu de chaque partie de contenu, une balise placée n'importe où dans un modèle — ou collée dans un champ de contenu — reçoit donc le même traitement.

## Où fonctionnent les balises de remplacement {/* #where-replacement-tags-work */}
Tout ce que produit le moteur de rendu finit dans une chaîne de page assemblée, et la passe de remplacement s'exécute sur cette chaîne. Les balises fonctionnent donc partout où vous pouvez écrire du texte de modèle :

- **Modèles de mise en page** — le squelette de page géré dans le panneau d'administration.
- **Modèles de parties de contenu** — les modèles du jeu de modèles actif, les modèles personnalisés et les valeurs par défaut fournies.
- **Code d'en-tête et de pied de page d'administration d'un modèle** — les champs de bloc `HEADER` et `FOOTER` stockés dans l'enregistrement du modèle.
- **Blocs personnalisés** — blocs supplémentaires qu'un modèle de mise en page définit.
- **Champs de niveau de structure et d'article** — par exemple les mots-clés du niveau ou une valeur canonique personnalisée.

Les balises de bloc de mise en page telles que `{CONTENT}`, `{HEADER}`, `{LEFT}`, `{RIGHT}` et `{FOOTER}` sont remplies directement depuis la pile d'articles rendue avant l'exécution de la passe de remplacement. Voir les [balises de mise en page](../layout-tags/index.md) pour celles-ci.

## Syntaxe {/* #syntax */}
| Forme | Rôle |
| ---- | ------- |
| `{NAME}` | Balise simple sans paramètres. |
| `{NAME:parameter}` | Balise avec un paramètre. |
| `{NAME:a,b,c}` | Balise avec paramètres séparés par des virgules ; laissez les paramètres finaux vides (`,,`) lorsque vous les sautez. |
| `[NAME]…[/NAME]` | Section qui conserve son contenu lorsqu'une valeur ou une condition existe. |
| `[NAME_ELSE]…[/NAME_ELSE]` | Section qui conserve son contenu lorsque la valeur ou la condition n'existe pas. |
| `<!--NAME_START//-->…<!--NAME_END//-->` | Marqueurs de section de commentaire ; le contenu interne est conservé ou supprimé dans son ensemble. |
| `[comment]…[/comment]` | Supprimé avant la passe de remplacement ; utilisez-le pour des explications ou pour masquer du balisage. |

Les paramètres sont séparés par des virgules sauf si une balise documente un autre séparateur. N'entourez pas les noms de classe ni les valeurs d'accolades. Les noms de balise tiennent compte de la casse : écrivez `{SITE}`, `{TEMPLATE}`, `{DATE_LONG}`, `{NAV_LIST_UL:…}` et `{SHOW_CONTENT:…}` exactement comme indiqué. Les blocs de modèle rendus par le moteur de modèle de partie de contenu, tels que `[IMAGE]…[/IMAGE]`, et la balise `{URL:…}` correspondent indépendamment de la casse ; toutes les autres balises et blocs, y compris `{SOCIAL_SHARE}` et `[PRINT]`, tiennent compte de la casse.

## Ordre de traitement {/* #processing-order */}
phpwcms rend toutes les parties de contenu de l'article courant (ou la liste d'articles du niveau), assemble la mise en page, puis résout la page dans cet ordre :

1. Blocs `[404]…[/404]` et `[404_ELSE]…[/404_ELSE]`.
2. Mise en page de rendu ou mise en page d'impression ; `{CONTENT}` est remplacé par le contenu rendu, `{CURRENT_URL}` en mode impression.
3. Blocs personnalisés : `{KEY}` rempli à partir de la valeur du bloc, enveloppé par `[KEY]…[/KEY]` et `[KEY_ELSE]…[/KEY_ELSE]`.
4. Blocs `[comment]…[/comment]` supprimés.
5. Marqueurs d'onglets de partie de contenu.
6. Sections `[IF_LIST_MODE]` et `[ELSE_LIST_MODE]`.
7. Conditions d'appareil `<!--if:…-->…<!--/if-->` (première passe).
8. `{CURRENT_ARTICLEID}` et `{CURRENT_CATEGORYID}`.
9. `[LEVEL<n>_ID]…[/LEVEL<n>_ID]` avec `{LEVEL<n>_ID}`.
10. Sections `[IF_CAT:id,id]` et `[IF_NOTCAT:…]` avec `{IF_CAT_ID}` et `{IF_NOTCAT_ID}`.
11. `{SHOW_CONTENT:…}`.
12. `{SITE}` et `{TEMPLATE}` ; puis les balises PHP en ligne lorsque le PHP en ligne est activé.
13. `{BREADCRUMB…}`, puis `{NAV_LIST_UL:…}`, puis les balises de navigation obsolètes lorsque le mode obsolète est défini.
14. Balises fixes de date et d'heure : `{DATE_LONG}`, `{DATE_MEDIUM}`, `{DATE_SHORT}`, `{DATE_ARTICLE}`, `{TIME_LONG}`, `{TIME_SHORT}`, `{TIME_ARTICLE}`.
15. Espaces réservés du formulaire de recherche `###search_input_###`.
16. `{RELATED:…}`, `{NEW:…}`, `{RSSIMG}`, `{KEYWORD:…}`, `{URL:…}`, `{BROWSE:…}`.
17. La couche de balisage de texte — BBCode, Markdown et formatage d'entrée similaire — plus toutes les paires de remplacement globales enregistrées. L'option de configuration `parse_html_mode` décide si elle s'exécute ici (vide ou `before`, la valeur par défaut), plus tard (`after`), ou deux fois (`before+after`).
18. Scripts de rendu du frontend et rendus frontend des modules ; les scripts peuvent ajouter ici leurs propres paires de remplacement globales.
19. Conditions d'appareil (passe finale), PHP en ligne à nouveau, `{LAZY_LOADING}`.
20. Meta `description` et `keywords` automatiques, Open Graph et Twitter Cards, et la meta `generator`.
21. Liens `[PRINT]` et `[PRINT_PDF]`, puis `{AUTHOR}`, la famille `{DATE:…}` et `{CATEGORY}`.
22. `{SOCIAL_SHARE…}`, et commentaires d'injection dans l'en-tête pour JS et CSS.
23. Pagination des parties de contenu : `{CP_PAGINATE}`, `{CP_PAGINATE_PREV}`, `{CP_PAGINATE_NEXT}`, `{CP_PAGINATE_CLASS}` et `[CP_PAGINATE_MENU]`.
24. Sections `LOGGED_IN` et `LOGGED_OUT`, conversion `[HTML]` et `[HTML_SPECIAL]`.
25. Consentement aux cookies, codes de suivi, réécriture d'URL d'alias, blocs de langue `[LANG:xx]` et jetons `@@Text@@`.
26. Nettoyage tardif `[comment]…[/comment]` et suppression des commentaires HTML en ligne ordinaires.
27. Assemblage du document : doctype avec `{DOCTYPE_LANG}`, base href, `title`, fichiers CSS, code d'en-tête personnalisé, balise body et JS de body.

Les balises fixes `{DATE_*}` et `{TIME_*}` et la famille paramétrique `{DATE:…}` s'exécutent sur toute la page, les balises de date se résolvent donc partout — mise en page, en-tête et pied de page, et sortie des parties de contenu.

## Balises de remplacement personnalisées {/* #custom-replacement-tags */}
Un script de rendu du frontend enregistre ses propres balises en ajoutant des paires clé-valeur à la liste de remplacement globale :

```php
$content['globalRT']['{MY_TAG}'] = 'replaced with this';
```

Les paires sont appliquées par simple remplacement de chaîne pendant la couche de balisage de texte et après les scripts, gardez donc la clé sous forme de chaîne littérale avec accolades. Un script de rendu du frontend se trouve dans le dossier de scripts actif et s'exécute à chaque requête du frontend.

## Exemples {/* #examples */}
Balise dans un modèle de mise en page :

```html
<footer>&copy; {DATE_LONG} — {SITE}</footer>
```

Section de garde autour d'une valeur facultative :

```
[AUTHOR]<p>{AUTHOR}</p>[/AUTHOR]
```

## Groupes de balises {/* #tag-groups */}
| Page | Groupe |
| ---- | ----- |
| [NAV_LIST_UL](02-nav-list-ul.md) | Navigation ul/li issue de l'arborescence de structure |
| [Balises de site et de serveur](03-site.md) | `{SITE}`, `{TEMPLATE}`, `{IP}`, `{LAZY_LOADING}` |
| [SHOW_CONTENT](04-show-content.md) | intégrer des articles et des parties de contenu |
| [Balises d'article](05-article.md) | `{AUTHOR}`, `{CATEGORY}`, champs de résumé d'article |
| [Pagination des parties de contenu](06-cp-paginate.md) | `{CP_PAGINATE}` et balises associées |
| [Balises meta et d'en-tête](07-meta.md) | titre de page, canonique, Open Graph, `{DOCTYPE_LANG}` |
| [Date et heure](08-date-time.md) | famille `{DATE_*}`, `{TIME_*}`, `{DATE:…}` |
| [Fonctions de connexion](09-login-functions.md) | `LOGGED_IN`/`LOGGED_OUT`, balises de connexion frontend |
| [RSS](10-rss.md) | `{RSSIMG}`, liens de flux |
| [Fonctions et balises diverses](11-functions-misc.md) | `{NEW}`, `{RELATED}`, `{BROWSE}`, `{URL}`, `{BREADCRUMB}`, formulaire de recherche, blocs de langue, `@@Text@@` |

## Balises de remplacement obsolètes {/* #deprecated-replacement-tags */}
Les balises suivantes existent encore mais ne s'affichent que lorsque le mode obsolète est activé dans le fichier de configuration :

- Navigation : `{NAV_LIST}`, `{NAV_LIST_TOP}`, `{NAV_LIST_CURRENT}`, `{NAV_ROW}`, `{NAV_ROW:…}`, `{NAV_TABLE_SIMPLE}`, `{NAV_TABLE_COLUMN}`
- Images : `{RANDOM:…}`, `{RANDOM_GIF:…}`, `{RANDOM_JPEG:…}`, `{RANDOM_PNG:…}`, `{IMAGE:…}`, `{IMAGE_LEFT:…}`, `{IMAGE_RIGHT:…}`, `{IMAGE_CENTER:…}`

Deux autres comportements hérités ne dépendent pas de cet interrupteur : `{GT:…}` ne s'affiche que lorsque l'option du module de traduction Google est définie, et les anciennes URL d'images redimensionnées sont réécrites vers le chemin de redimensionnement actuel à la sortie. N'utilisez pas de balises obsolètes dans les nouveaux modèles.

## Voir aussi {/* #see-also */}
- [NAV_LIST_UL](02-nav-list-ul.md)
- [SHOW_CONTENT](04-show-content.md)
- [Fonctions et balises diverses](11-functions-misc.md)
- [Balises de mise en page](../layout-tags/01-layout-tags.md)
