---
title: Balises de site et de serveur
description: Résout les URL d'installation, les chemins de modèles, les valeurs de requête et la sortie des aides d'image.
sidebar_position: 3
---

# Balises de site et de serveur

Ces balises représentent des chemins à l'échelle de l'installation et des valeurs de requête. Elles fonctionnent partout où s'exécute la passe de remplacement — modèles de mise en page, modèles de parties de contenu et code d'en-tête et de pied de page d'administration.

## Syntaxe {/* #syntax */}

```
{SITE}
{TEMPLATE}
{PHPWCMS_URL}
{PHPWCMS_TEMPLATE}
{IP}
{PHPWCMS_RESIZE_IMAGE}
{LAZY_LOADING}
{RSSIMG}
```

Ce sont toutes des balises simples sans paramètres.

## Balises {/* #tags */}

| Balise | Se résout en | Description |
| --- | ----------- | ----------- |
| `{SITE}` | URL d'installation | URL absolue de l'installation, sensible au protocole. Voir [PHPWCMS_URL](#phpwcms_url). |
| `{TEMPLATE}` | chemin du modèle | Chemin URL du répertoire de modèles courant, par exemple `template/`. |
| `{PHPWCMS_URL}` | URL d'installation | Même valeur que `{SITE}` ; voir [PHPWCMS_URL](#phpwcms_url). |
| `{PHPWCMS_TEMPLATE}` | chemin du modèle | Même valeur que `{TEMPLATE}`. |
| `{IP}` | IP du visiteur | IP du client, anonymisée en mode RGPD. Voir [Mode RGPD](#gdpr-mode). |
| `{PHPWCMS_RESIZE_IMAGE}` | chemin de redimensionnement d'image | `img/cmsimage.php` ou, avec la réécriture d'URL activée, `im`. |
| `{LAZY_LOADING}` | chaîne d'attribut loading | `loading="…" decoding="async"` à partir de la valeur de configuration `lazy_loading` (`lazy`, `eager` ou `auto`, par défaut `lazy`) ; vide lorsqu'elle est désactivée. Les parties de contenu l'ajoutent à leurs balises `img`. |
| `{RSSIMG}` | balisage d'icône RSS | Valeur de la valeur par défaut du modèle d'image RSS, une icône de flux SVG en ligne. |

`{RSSIMG}` appartient au [groupe RSS](10-rss.md) et n'est listé ici que pour être complet.

## Exemples {/* #examples */}

`{SITE}` et `{TEMPLATE}` sont remplacés deux fois pour que la page finale et la couche de balisage de texte les voient tous les deux :

- Dans la passe de remplacement principale, avant le rendu de la navigation.
- À l'intérieur de la couche de balisage de texte après l'analyse du texte de la partie de contenu, pour qu'un `{SITE}` dans le texte d'un article se résolve aussi.

```html
<!-- template source -->
<a href="{SITE}page.html"><img src="{TEMPLATE}img/logo.png" alt="" /></a>

<!-- output -->
<a href="https://example.com/page.html"><img src="template/img/logo.png" alt="" /></a>
```

`{LAZY_LOADING}` s'exécute en une seule passe à la fin de la cascade de remplacement, car les parties de contenu l'intègrent dans les balises d'image au moment du rendu.

## PHPWCMS_URL {/* #phpwcms_url */}

`{SITE}` et `{PHPWCMS_URL}` portent la même valeur, mais s'exécutent à des étapes différentes :

| Balise | Utilisée dans | S'exécute pour |
| --- | ------- | -------- |
| `{SITE}` | sortie de page et couche de balisage de texte | chaque requête du frontend |
| `{PHPWCMS_URL}` | passe de remplacement globale | texte d'e-mail de newsletter et sortie de vérification du frontend |

Utilisez `{PHPWCMS_URL}` dans les modèles livrés à la fois au navigateur et dans un texte d'e-mail, par exemple un modèle de confirmation de newsletter. Sinon, utilisez `{SITE}`.

## Mode RGPD {/* #gdpr-mode */}

Lorsque le mode RGPD est activé dans le fichier de configuration, `{IP}` retourne une adresse anonymisée — la seconde moitié de l'adresse est mise à zéro (style IPv4 `76.97.0.0`) — au lieu de l'adresse brute du client. La balise ne se résout que dans la passe de remplacement globale, elle est donc disponible dans le texte d'e-mail de newsletter et dans la vérification du frontend, pas dans la sortie de la page principale.

## Balises absentes en 2.x {/* #tags-not-present-in-2x */}

Des versions plus anciennes et de la documentation tierce listent des balises de site supplémentaires qui n'existent plus. Ne les utilisez pas ; le tableau montre ce qui les a remplacées :

| Balise supprimée | Remplacement |
| ----------- | ----------- |
| `{SITE_NAME}`, `{SITE_LEVELKEY}`, `{SITE_LINK_*}` | texte de modèle simple ; les noms de niveau proviennent de la structure, la navigation de [NAV_LIST_UL](02-nav-list-ul.md) |
| `{PHPWCMS_ROOT}` | non disponible comme balise de remplacement |
| `{PHPWCMS_USER_IP}`, `{USER_AGENT}`, `{HTTP_DNT}` | non gérés ; utilisez les conditions d'appareil `<!--if:…-->` ou un script de rendu du frontend |
| `{PHPWCMS_DOMAIN}` | non géré |

## Voir aussi {/* #see-also */}

- [Balises meta et d'en-tête](07-meta.md)
- [Fonctions de connexion](09-login-functions.md)
- [RSS](10-rss.md)
- [Fonctions et balises diverses](11-functions-misc.md)
