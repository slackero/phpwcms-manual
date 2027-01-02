---
title: NAV_LIST_UL
description: Rend l'arborescence des niveaux de structure sous forme de navigation ul/li avec variantes repliées, Bootstrap et menu d'articles.
sidebar_position: 2
---

# NAV_LIST_UL

`{NAV_LIST_UL}` est la balise de remplacement de navigation principale. Elle rend l'arborescence des niveaux de structure sous forme de balisage `ul/li`. Elle fonctionne aussi bien dans les modèles de mise en page, les modèles de parties de contenu et le code d'en-tête et de pied de page d'administration ; vous pouvez la placer autant de fois que nécessaire.

## Syntaxe {/* #syntax */}
```
{NAV_LIST_UL: menu_type, start_id, max_depth, class_path, class_active, ul_id_name, wrap_ul_div, wrap_link_text, articlemenu}
```

Tous les paramètres sont séparés par des virgules. Les paramètres finaux non définis peuvent être laissés vides (`,,`). N'entourez pas les noms de classe ni les valeurs d'accolades.

## Paramètres {/* #parameters */}
| # | Nom | Valeur par défaut | Description |
| - | ---- | ------- | ----------- |
| 1 | `menu_type` | *(vide)* | Variante de sortie, voir le tableau des types de menu ci-dessous. |
| 2 | `start_id` | `0` | ID du niveau de structure où commencer ; `0` = racine. |
| 3 | `max_depth` | `0` | Profondeur maximale des niveaux ; `0` = tous les niveaux. |
| 4 | `class_path` | *(vide)* | Classes du chemin actif et des listes, séparées par `\|` : la première valeur est la classe du chemin actif et du `<li>` actif, les valeurs suivantes sont les classes `<ul>` par profondeur (`active-path\|ul_class_level1\|ul_class_level2\|…`). |
| 5 | `class_active` | *(vide)* | Classes actives, séparées par `\|` : la première valeur sur le `<li>` actif, la deuxième sur le `<a>` actif (`class_active_li\|class_active_a`). |
| 6 | `ul_id_name` | *(vide)* | Préfixe des ID d'éléments : chaque liste reçoit `id="<name>_<level_id>"`, chaque élément `id="li_<name>_<key>"`. |
| 7 | `wrap_ul_div` | `0` | `0` désactivé, `1` `<div>`, `2` `<div id="ul_div_…">`, `3` `<div class="nav-level-0">` (préfixe de classe par défaut `nav-level-` plus la profondeur). Les valeurs supérieures à 3 reviennent à `2`, les valeurs inférieures à 0 à `0`. |
| 8 | `wrap_link_text` | *(vide)* | Enveloppe du texte du lien : `prefix\|suffix` autour du texte à l'intérieur de l'élément `<a>`. |
| 9 | `articlemenu` | *(vide)* | Options de la liste d'articles, pertinentes uniquement pour les types de menu d'articles — voir ci-dessous. |

## Types de menu {/* #menu-types */}
| Type | Comportement |
| ---- | -------- |
| *(vide)* | Menu complet simple, tous les niveaux dépliés. |
| `A` | Inclut les titres d'articles de chaque niveau comme éléments de menu. |
| `AH` | `A`, mais ignore le premier article (évite de doubler le lien parent). |
| `B` | Balisage `<li class="dropdown">` compatible avec le dropdown Bootstrap. |
| `BA` / `BAH` | Bootstrap plus articles, éventuellement avec le premier article masqué. |
| `P` | Rend aussi un lien vers le niveau parent. |
| `PB` | Lien vers le niveau parent plus balisage dropdown Bootstrap. |
| `PA` / `PBA` / `PBAH` | Variantes parentes des types d'articles. |
| `F` | Replié : seul le chemin actif se déplie. |
| `FA` / `FAH` / `FP` / `FPA` / `FPAH` | Variantes combinées repliées (repli plus articles ou lien parent). |
| `HCSS` / `HCSSP` | Menu CSS d'exemple horizontal, éventuellement avec lien parent. |
| `VCSS` / `VCSSP` | Menu CSS d'exemple vertical, éventuellement avec lien parent. |

`HCSS`, `HCSSP`, `VCSS` et `VCSSP` émettent un échafaudage `<div class="hcss_menu">`, `<div class="hcssp_menu">`, `<div class="vcss_menu">` ou `<div class="vcssp_menu">` (type en minuscules plus `_menu`) prévu comme point de départ pour votre propre CSS.

## Options du menu d'articles {/* #article-menu-options */}
Le 9e paramètre n'est utilisé que par les types contenant `A`. Il est séparé par des barres verticales, avec des sous-valeurs séparées par des deux-points. La composition illustrative ci-dessous montre tous les emplacements dans une seule balise :

```
{NAV_LIST_UL:FAH,0,3,,nav-active,menu,2,|,0|300x80x1|description:40|inside|<span class="menu-desc">[%TEXT%]</span>}
```

| Emplacement | Valeurs | Rôle |
| ---- | ------ | ------- |
| 1 | profondeur de départ entière | Le menu d'articles est rendu à partir de cette profondeur de récursion ; vide ou `0` rend à chaque profondeur. |
| 2 | `W×H[×1]` | Taille de l'image de résumé d'article ; le `×1` final active le recadrage. |
| 3 | `description[:N]`, `menutitle[:N]`, `teaser[:N]`, `teaser:HTML` | Source du texte : description du résumé, menutitle de l'article ou texte teaser ; le texte du lien revient au titre de l'article lorsqu'aucun menutitle n'est défini. `N` positif = limite de mots, `N` négatif = limite de caractères. |
| 4 | `inside` | Rend le span de résumé à l'intérieur du lien au lieu d'après. |
| 5 | HTML | Modèle d'enveloppe personnalisé pour le résumé avec les espaces réservés `[%IMAGE%]`, `[%IMAGE_NAME%]` et `[%TEXT%]` ; par défaut `<span class="amenu-extended">…</span>`. |

## Sortie {/* #output */}
Le moteur de rendu produit des éléments `<ul>` imbriqués, une classe par profondeur (nommage `nav-level-<depth>` lorsque `wrap_ul_div` est `3`), avec le chemin actif marqué par les classes des paramètres 4 et 5. Les entrées d'articles réutilisent l'image de résumé et le texte teaser configurés dans les options du menu d'articles.

Utilisation typique dans un modèle de mise en page :

```html
<nav>{NAV_LIST_UL:F,0,2,active-path,active,mainnav,1,|}</nav>
```

## Exemples {/* #examples */}
Menu complet déplié depuis la racine, sur deux niveaux :

```
{NAV_LIST_UL:,0,2}
```

Menu replié avec classe de chemin actif et classe de lien actif :

```
{NAV_LIST_UL:F,0,0,active-path,active,mainnav,1}
```

Dropdown Bootstrap avec titres d'articles et images de résumé :

```
{NAV_LIST_UL:BAH,0,2,,active,,2,|,0|120x90|description:60|inside|<span class="menu-desc">[%TEXT%]</span>}
```

:::warning
Les balises de navigation obsolètes — `{NAV_LIST}`, `{NAV_LIST_TOP}`, `{NAV_LIST_CURRENT}`, `{NAV_ROW}`, `{NAV_TABLE_SIMPLE}` et `{NAV_TABLE_COLUMN}` — existent encore mais ne s'affichent que lorsque le mode obsolète est activé dans le fichier de configuration. Ne les utilisez pas dans les nouveaux modèles.
:::

:::note
Le lien de déconnexion felogin apparaît comme dernier niveau virtuel dans la navigation lorsque le lien de déconnexion est configuré dans le fichier INI de connexion ; le moteur de rendu de navigation le prend comme une entrée normale.
:::

## Voir aussi {/* #see-also */}
- [Présentation des balises de remplacement](01-overview.md)
- [Balises de site et de serveur](03-site.md)
- [Fonctions et balises diverses](11-functions-misc.md)
- [Balises de mise en page](../layout-tags/01-layout-tags.md)
