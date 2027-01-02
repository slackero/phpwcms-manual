---
title: Balises meta et d'en-tête
description: Explique comment phpwcms remplit le titre de page, la description, les mots-clés, les liens canoniques, Open Graph et d'autres valeurs d'en-tête.
sidebar_position: 7
---

# Balises meta et d'en-tête

phpwcms construit automatiquement l'en-tête du document : doctype et langue du document, type de contenu, base href, titre de page, description, mots-clés, lien canonique et meta de partage social. Vous l'enrichissez avec des entrées d'en-tête enregistrées par un script de rendu du frontend, ou avec du code personnalisé dans les champs d'en-tête d'un modèle.

## Syntaxe {/* #syntax */}

```
{DOCTYPE_LANG}
```

`{DOCTYPE_LANG}` est la seule balise de remplacement de ce groupe. Les autres valeurs d'en-tête sont produites à partir de l'article, du niveau et des paramètres de configuration décrits ci-dessous.

## Langue du document {/* #document-language */}

L'attribut `lang` de l'élément `html` provient du paramètre de langue du doctype. L'espace réservé `{DOCTYPE_LANG}` se trouve dans la chaîne de modèle du doctype et reçoit le code à deux lettres de la langue du frontend (par exemple `en`, `de`). Avec `use_content_lang` activé, la langue d'un niveau de structure remplace la valeur par défaut, un sous-arbre traduit sert donc un attribut `lang` correspondant. La même valeur alimente `og:locale` et les [balises de date](08-date-time.md) localisées.

Les doctypes XHTML (modes 1 et 2) émettent en plus `xml:lang` ; les formes HTML 4.01 et HTML5 n'émettent que `lang`.

## Titre de page {/* #page-title */}

phpwcms écrit le titre de page dans l'élément `title`. La valeur est construite à partir de trois parties — titre de mise en page, nom du niveau de structure et titre de l'article — fusionnées dans l'ordre configuré par `layout_title_order` (par défaut `0` : titre de mise en page, niveau, article), jointes par `layout_title_spacer` (par défaut ` | `). Les ordres `1` à `14` produisent d'autres combinaisons jusqu'à une seule partie ; les parties vides disparaissent et les doublons sont fusionnés.

Un titre personnalisé l'emporte sur le titre composé : le titre de page de l'article pour l'article, le titre de page du niveau pour le niveau. Les paires de balises de remplacement dans le titre de page sont nettoyées avant la sortie — les paires `{TAG}…{/TAG}` sont remplacées par leur contenu interne — aucune balise parasite ne fuit donc dans le titre.

| Source | Priorité |
| ------ | -------- |
| Champ de titre de page de l'article | 1 — vue de détail de l'article |
| Champ de titre de page du niveau | 2 — vue de niveau et mode liste |
| Titre composé à partir de la mise en page, du niveau et de l'article | 3 — repli |

## Description et mots-clés {/* #description-and-keywords */}

| Valeur | Source | Comportement |
| ----- | ------ | -------- |
| `description` | Champ Description de l'article affiché | Ajoutée lorsque l'article en définit une ; alimente `og:description`. |
| `description` | Info text du niveau courant | Repli lorsque la page n'a pas encore de description et que le niveau porte un info text. |
| `keywords` | Mots-clés de l'article plus mots-clés du niveau | Fusionnés, mots-clés de classe `*CSS-…*` filtrés, ajoutés comme une seule meta `keywords` lorsqu'aucune n'était définie. |

La description et les mots-clés automatiques ne sont ajoutés au bloc d'en-tête personnalisé que lorsqu'aucune meta `description` ou `keywords` n'a été définie auparavant — un modèle ou un script de rendu du frontend peut définir la même entrée plus tôt pour conserver sa propre valeur.

Robots : lorsque les métadonnées de l'article définissent `noindex` ou `nofollow`, phpwcms émet un élément meta `robots` et l'en-tête HTTP `X-Robots-Tag` correspondant.

## Lien canonique {/* #canonical-link */}

Le lien canonique se résout dans cet ordre :

| Source | Champ ou paramètre | Comportement |
| ------ | ---------------- | -------- |
| Canonique personnalisé de l'article | Champ canonical de l'article | Remplace tout autre canonique. |
| Canonique personnalisé du niveau | Champ canonical du niveau | Les valeurs relatives se résolvent par rapport à l'URL d'installation ; une valeur commençant par `{SITE}` s'étend d'abord en URL d'installation. |
| Canonique automatique | par défaut, sauf `canonical_off` | Pointe vers l'alias de l'article, ou vers l'alias du niveau lorsque le niveau affiche exactement un article. |
| Désactivé | Paramètre `canonical_off` | Aucun lien canonique. |

Avec `force301_2struct` activé, le canonique automatique devient une véritable redirection 301 vers l'alias du niveau lorsque la redirection est autorisée. Un niveau peut s'exclure de la redirection, et les requêtes POST ainsi que les vues paginées par parties de contenu conservent leur URL. La redirection du niveau vers son alias s'exécute plus tôt pour les URL de niveau simples (`force301_2struct`) et pour les URL d'article avec alias (`force301_id2alias`).

## Open Graph et partage social {/* #open-graph-and-social-sharing */}

Lorsque le rendu des liens sociaux est activé et que la page autorise le partage (par niveau ou par article), le moteur de rendu ajoute :

| Meta | Valeur |
| ---- | ----- |
| `og:type` | `website` sur les pages de niveau, `article` sur les pages d'article. |
| `og:title` | Titre Open Graph assaini — titre de l'article, nom du niveau ou titre de mise en page, avec les paires `{TAG}…{/TAG}` nettoyées. |
| `og:url` | URL de la page sans les valeurs GET `phpwcms_output_action`, `print`, `phpwcms-preview`, `unsubscribe` et `subscribe`. |
| `og:site_name` | Titre de mise en page lorsqu'il est défini. |
| `og:locale` | Locale définie par un script du frontend, sinon la locale canonique de `{DOCTYPE_LANG}` avec la langue par défaut et `en` comme replis. |
| `og:description` | Description de l'article lorsqu'elle est définie. |
| `og:image` | Image de boutique, de news ou d'article dans la taille d'image Open Graph configurée (par défaut `1200x630x0` ; `1200x630x1` n'est utilisé que lorsque le paramètre est vide), sinon l'image Open Graph par défaut lorsqu'elle existe. |

Twitter et X Cards : `twitter:card` vaut `summary_large_image` par défaut lorsque la page a une image, sinon `summary`. Un commentaire de modèle `<!--TWITTER:summary-->`, `<!--TWITTER:summary_large_image-->`, `<!--TWITTER:player-->` ou `<!--TWITTER:app-->` le remplace, tout comme la valeur `twitter:card` définie par un script du frontend. `twitter:site` provient de la valeur Twitter site configurée ; `twitter:creator` provient du nom d'auteur de l'article lorsqu'il commence par `@`.

## Meta generator {/* #generator-meta */}

L'élément meta `generator` et l'en-tête `X-phpwcms-Release` sont rendus sauf si le générateur est désactivé dans la configuration ou si l'installation fonctionne en mode whitelabel.

## Base href et viewport {/* #base-href-and-viewport */}

phpwcms ajoute un élément base lorsque `base_href` est défini (`true` utilise l'URL d'installation ; un chemin utilise ce chemin), et une meta `viewport` issue du paramètre `viewport`. La passe de doctype écrit aussi la meta de type de contenu à partir du jeu de caractères de l'installation, ou la forme courte HTML5 `<meta charset="…">` en mode de doctype 3 (`<!DOCTYPE html>`).

## Ajouter des meta depuis des scripts {/* #adding-meta-from-scripts */}

Les scripts de rendu du frontend enregistrent des entrées d'en-tête supplémentaires avec `set_meta($name, $content, $type, $return, $allow_multiple)` :

| Valeur | Valeur par défaut | Description |
| ----- | ------- | ----------- |
| Nom ou propriété | — | Nom de meta (`description`) ou propriété (`og:image`). |
| Contenu | — | Valeur, échappée pour HTML à la sortie. |
| Type d'attribut | `name` | `name`, `property`, `itemprop`, `http-equiv` ou n'importe quel nom d'attribut. |
| Renvoyer le balisage | désactivé | Activé, retourne la chaîne meta construite au lieu de l'enregistrer dans le code d'en-tête. |
| Autoriser plusieurs | désactivé | Activé, ajoute au lieu d'écraser — utilisé pour plusieurs valeurs `og:image`. |

## Exemples {/* #examples */}

```html
<!-- template source -->
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#ffffff">
```

Les entrées d'en-tête personnalisées sont insérées telles quelles et ne passent pas par la passe de remplacement. Écrivez une URL complète pour une entrée `og:image`, par exemple `https://example.com/images/share.png` ; une balise `{SITE}` dans le code d'en-tête reste littérale.

:::note
- `{DOCTYPE_LANG}` sélectionne aussi les noms de mois et de jours localisés dans les [balises de date](08-date-time.md).
- `{SITE}` dans une valeur canonique s'étend en URL d'installation ; voir [balises de site et de serveur](03-site.md).
- Une valeur commençant par `{SITE}` dans une URL de formulaire de connexion s'étend de la même manière ; voir [fonctions de connexion](09-login-functions.md).
:::

## Voir aussi {/* #see-also */}

- [Balises de site et de serveur](03-site.md)
- [Balises d'article](05-article.md)
- [Date et heure](08-date-time.md)
- [Fonctions de connexion](09-login-functions.md)
