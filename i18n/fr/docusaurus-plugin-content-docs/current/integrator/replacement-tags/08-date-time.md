---
title: Date et heure
description: Documente les balises de remplacement fixes et paramétriques de date et d'heure ainsi que leurs options de formatage.
sidebar_position: 8
---

# Date et heure

Il existe deux groupes de balises de date : les balises fixes qui prennent leur format dans la configuration, et les balises paramétriques qui nomment le format PHP `date()` directement dans la balise.

## Syntaxe {/* #syntax */}

```
{DATE_LONG}          {DATE_MEDIUM}          {DATE_SHORT}          {DATE_ARTICLE}
{TIME_LONG}          {TIME_SHORT}           {TIME_ARTICLE}

{DATE:format}
{NOW:format}
{LIVEDATE:format}
{KILLDATE:format}
{DATE:format lang=xx}
```

## Balises fixes {/* #fixed-tags */}

| Balise | Format par défaut | Description |
| --- | -------------- | ----------- |
| `{DATE_LONG}` | `l, j. F Y` | Date courante, détaillée (`Monday, 1. October 2003`). |
| `{DATE_MEDIUM}` | `D, j. M y` | Date courante, moyenne (`Mon, 1. Oct 03`). |
| `{DATE_SHORT}` | `Y/m/d` | Date courante. |
| `{DATE_ARTICLE}` | `Y/m/d` | Date de l'article affiché, formatée avec la valeur par défaut du modèle de date d'article. |
| `{TIME_LONG}` | `H:i:s` | Heure courante avec les secondes. |
| `{TIME_SHORT}` | `H:i` | Heure courante. |
| `{TIME_ARTICLE}` | `H:i` (format d'heure courte) | Heure de l'article affiché. |

Les balises de date fixes se formatent avec les valeurs par défaut du modèle de date, le paramètre de langue de date localise donc les noms de mois et de jours. Toutes les valeurs proviennent par défaut de la configuration ; dans les valeurs par défaut des modèles, vous configurez la clé de langue et les chaînes de format.

## Balises paramétriques {/* #parametric-tags */}

La passe de date paramétrique s'exécute sur la page assemblée après le rendu de l'article et pour chaque entrée dans les modèles de liste d'articles, en remplaçant :

| Balise | Date utilisée |
| --- | --------- |
| `{DATE:format}` | Date de l'article en vue article, heure courante sinon. |
| `{NOW:format}` | Toujours l'heure courante. |
| `{LIVEDATE:format}` | Date live de l'article. Le contenu `[LIVEDATE]…[/LIVEDATE]` reste uniquement lorsqu'elle est définie. |
| `{KILLDATE:format}` | Date kill de l'article. Le contenu `[KILLDATE]…[/KILLDATE]` reste uniquement lorsqu'elle est définie. |

En dehors de la vue de détail d'article, la passe utilise l'heure courante pour les quatre valeurs, `{LIVEDATE:…}` et `{KILLDATE:…}` affichent donc l'heure courante à cet endroit.

Le format suit les codes PHP `date()`.

### Paramètre lang {/* #lang-parameter */}

```
{DATE:j. F Y lang=de}
```

Lorsque la balise se termine par ` lang=<deux lettres>`, le moteur de rendu passe aux noms de jours et de mois localisés pour cette langue. Les fichiers de langue de date fournis couvrent les langues de phpwcms, avec les alias `cz` vers `cs`, `se` vers `sv`, `vn` vers `vi`, `el` vers `gr`, `uk` vers `ua`, `zh` vers `zh-cn` et `in` vers `id`. Une langue vide utilise `{DOCTYPE_LANG}`.

Sans le paramètre `lang`, les lettres de format de jour et de mois se localisent tout de même automatiquement lorsque la langue du document n'est pas `en` et que le format contient `M`, `F`, `D` ou `l` ; sinon le format `date()` simple s'exécute.

### Option set {/* #set-option */}

```
{DATE:format set=<timestamp>}
{DATE:format set=<date string>}
```

Les callbacks de date acceptent un ` set=` final dans la partie format : une valeur numérique est l'horodatage direct, une chaîne est analysée en horodatage. Sans lui, la balise utilise la date de l'article.

## Variante GMDATE {/* #gmdate-variant */}

Une autre paire paramétrique s'applique uniquement au texte d'e-mail de newsletter et à la vérification du frontend, pas aux pages normales :

```
{DATE:DATE_FORMAT[ SET:timestamp]}
{GMDATE:DATE_FORMAT[ SET:timestamp]}
```

`SET:` prend un horodatage ou une chaîne de date ; `{GMDATE:…}` rend en UTC. Utilisez la famille `{DATE:…}` ci-dessus sur les pages normales.

## SORTDATE {/* #sortdate */}

La partie de contenu news ajoute `{SORTDATE:format}` dans ses modèles d'entrée, liée à la date de tri de l'entrée — une balise à portée de partie de contenu. La balise se résout via les mêmes callbacks de date que ci-dessus.

## Exemples {/* #examples */}

```
{DATE_LONG} {TIME_SHORT}
{DATE:Y-m-d}
{DATE:j. F Y lang=fr}
{NOW:H:i set=1700000000}
[LIVEDATE]<span class="live">Live from {LIVEDATE:d.m.Y}</span>[/LIVEDATE]
```

:::note
- La documentation plus ancienne liste `{DATE_M_<format>}` et des variantes de mois similaires ; aucun tel gestionnaire n'existe dans phpwcms 2.x. Utilisez `{DATE:format lang=xx}` pour obtenir une sortie localisée.
- `{DOCTYPE_LANG}` définit la langue par défaut du document pour la localisation des dates ; voir [balises meta et d'en-tête](07-meta.md).
- Les dates d'article qui alimentent les balises paramétriques sont décrites dans [balises d'article](05-article.md).
:::

## Voir aussi {/* #see-also */}

- [Balises d'article](05-article.md)
- [Balises meta et d'en-tête](07-meta.md)
- [SHOW_CONTENT](04-show-content.md)
