---
title: Langues
description: Définissez la langue des niveaux de structure et des articles, rédigez du contenu multilingue et traduisez le texte avec des blocs de langue et des jetons de traduction.
sidebar_position: 1
---

# Langues

Un site web phpwcms peut servir du contenu en plusieurs langues. Vous attribuez une langue aux niveaux de structure et aux articles, rédigez du contenu propre à une langue avec des blocs de langue et traduisez le texte répété avec des jetons de traduction.

![Paramètre de langue dans le formulaire du niveau de structure](/img/manual/fr/languages/01-language-setting.webp)

## Langue des niveaux de structure et des articles {/* #language-of-structure-levels-and-articles */}
1. Ouvrez un niveau de structure ou un article pour le modifier.
2. Trouvez le champ **Langue**. Il apparaît lorsque le site autorise plus d'une langue.
3. Sélectionnez la langue du niveau ou de l'article.
4. Reliez l'entrée à son homologue dans la langue par défaut avec le sélecteur : choisissez un niveau ou un article de la langue par défaut.
5. Sur un article, les traductions sœurs de l'entrée liée sont listées comme liens sous le champ.

La page d'index est toujours dans la langue par défaut et n'a pas de paramètre de langue.

## Langue du frontend {/* #frontend-language */}
La langue active du frontend est déterminée dans cet ordre :

1. Le paramètre d'URL `?lang=xx` bascule le visiteur vers cette langue et stocke le choix dans la session et dans un cookie.
2. La langue du niveau de structure, lorsque la gestion de la langue du contenu est activée.
3. Le choix stocké dans la session.
4. Le choix stocké dans le cookie.
5. La langue que le navigateur envoie dans son en-tête `Accept-Language`.
6. La langue par défaut du site.

Une langue qui ne figure pas dans la liste des langues autorisées revient à la langue par défaut. La forme à deux lettres correspond à une forme complète : par exemple, `en-gb` correspond à `en`.

## Rediriger les visiteurs vers leur langue {/* #redirect-visitors-to-their-language */}
Deux scripts d'initialisation fournis redirigent les visiteurs vers une page d'accueil de langue : `lang.init.php` pour un domaine avec un niveau par langue (`/de/`, `/en/`), et `lang_redirect.php` lorsque vous associez des domaines ou voulez des URL d'accueil explicites. Tous deux sont des scripts d'initialisation dans `template/inc_script/frontend_init/disabled/` ; déplacez celui dont vous avez besoin d'un niveau vers le haut pour l'activer. Voir [Recettes de scripts frontend](../../tips/frontend-scripts.md) pour les bases de l'activation.

### Un domaine, un niveau par langue {/* #one-domain-one-level-per-language */}
Utilisez `lang.init.php` lorsque chaque langue est un niveau de structure de premier niveau :

```
[-] Webroot (ID 0)
 |--- DE (level 1, structure ID 1, alias de)
 |--- EN (level 1, structure ID 2, alias en)
```

1. Créez un niveau de premier niveau par langue et définissez son alias, par exemple `de` et `en`.
2. Copiez `template/inc_script/frontend_init/disabled/lang.init.php` vers `template/inc_script/frontend_init/lang.init.php`.
3. Modifiez la table `$phpwcms['id_lang']` du script pour que chaque ID de structure pointe vers sa langue :

   ```php
   $phpwcms['id_lang'] = [
       1 => 'de',
       2 => 'en',
   ];
   ```

4. Rechargez la racine du site.

Lorsqu'un visiteur ouvre la racine ou une page en dehors des niveaux de langue, le script lit l'en-tête `Accept-Language` du navigateur, prend les deux premières lettres et redirige avec HTTP 301 vers le niveau de langue correspondant. Un visiteur avec `de-DE` va au niveau 1, `en-US` au niveau 2. Une langue inconnue ou absente revient à la langue par défaut du site.

La redirection utilise l'alias du niveau et la forme de réécriture définie par la configuration : avec `rewrite_ext = '/'`, le visiteur arrive sur `/de/` ou `/en/` ; avec `.html` par défaut, sur `/de.html` ou `/en.html` ; sans réécriture d'URL, sur `index.php?de`. Un niveau sans alias est atteint via `id=<structure ID>`.

Sur un niveau de langue, le script définit aussi la langue du document et la langue par défaut sur la langue du niveau et bascule la racine de navigation vers ce niveau. Les autres niveaux conservent la langue par défaut du site.

:::note
La requête sur la racine redirige toujours ; la racine du site ne rend pas son propre contenu tant que `lang.init.php` est actif. Liez la racine du site aux niveaux de langue et laissez le script choisir l'entrée.
:::

:::tip
N'activez qu'une seule redirection selon la langue du navigateur à la fois. `lang.init.php` et la détection du navigateur de `lang_redirect.php` agissent tous deux sur la requête sur la racine et se chargent tous deux par ordre alphabétique.
:::

### Redirection par domaine avec URL d'accueil explicites {/* #per-domain-redirect-with-explicit-home-urls */}
Utilisez `lang_redirect.php` lorsque chaque langue dispose de son propre domaine, ou lorsque les pages d'accueil de langue ont besoin d'URL complètes que l'alias du niveau ne peut pas exprimer :

1. Copiez `template/inc_script/frontend_init/disabled/lang_redirect.php` vers `template/inc_script/frontend_init/lang_redirect.php`.
2. Modifiez `$_DOMAIN_REDIRECT` en haut du script. Chaque entrée associe un nom d'hôte à l'ID de structure de premier niveau, sa langue et l'URL d'accueil complète :

   ```php
   $_DOMAIN_REDIRECT = [
       'example.com'   => ['ID' => 2, 'LANG' => 'EN', 'HOME_URL' => 'https://www.example.com/en/'],
       'example.de'    => ['ID' => 1, 'LANG' => 'DE', 'HOME_URL' => 'https://www.example.de/de/'],
   ];
   ```

3. Laissez `$_DOMAIN_DETECT_BROWSER_LANG = true` pour rediriger les requêtes sur la racine selon la langue du navigateur. Avec `false`, le script ne touche pas aux requêtes sur la racine.
4. Rechargez les sites.

Le script envoie des redirections HTTP 301 :

- Un visiteur sur un niveau de langue dont l'hôte ne correspond pas à l'entrée du niveau est redirigé vers le `HOME_URL` de cette entrée.
- Un visiteur sur un niveau de langue dont l'ID de structure n'est pas listé dans `$_DOMAIN_REDIRECT` est redirigé vers le `HOME_URL` de la première entrée, qui fait office de valeur par défaut.
- Sur la racine, avec la détection du navigateur activée, le visiteur est redirigé vers le `HOME_URL` dont le `LANG` correspond à la langue du navigateur ; une langue inconnue utilise la première entrée. Avec la détection désactivée, la racine est rendue normalement.

Les valeurs `HOME_URL` sont libres : pointez-les vers `/de/`, `/en/`, un sous-domaine ou un domaine distinct. Le script ne fait que rediriger. Pour définir aussi la langue du site depuis l'arborescence de structure, associez-le à `lang.init.php` (avec `$_DOMAIN_DETECT_BROWSER_LANG = false` pour qu'un seul script décide de la redirection de la racine).

### Domaines différents par langue {/* #different-domains-per-language */}
`domaincheck.php` est la variante minimale : il vérifie l'hôte du niveau de premier niveau courant par rapport à un domaine codé en dur et redirige vers ce domaine tout en conservant le chemin de la page courante via `rel_url()`. Copiez-le vers `template/inc_script/frontend_init/domaincheck.php` et adaptez les noms d'hôtes et les ID de niveaux. Il n'effectue aucune détection de la langue du navigateur.

## Blocs de langue {/* #language-blocks */}
Écrivez du texte pour une langue spécifique à l'intérieur d'un bloc de langue :

```
[LANG:de]Deutscher Text[/LANG:de]
[LANG:en]English text[/LANG:en]
```

La syntaxe héritée fonctionne de la même manière :

```
[de]Deutscher Text[/de]
[en]English text[/en]
```

La balise de fermeture répète le code de langue, `[LANG:de]…[/LANG:de]` se ferme donc avec `[/LANG:de]` et `[de]…[/de]` se ferme avec `[/de]`. Les balises ne tiennent pas compte de la casse. Le bloc de langue conserve son contenu lorsque la langue du bloc correspond à la langue active du frontend, et le supprime sinon. Un bloc pour `en` reste aussi visible lorsque la langue active est `en-gb`. Les blocs de langue fonctionnent dans le contenu de la page et dans le titre de la page, et uniquement pour les langues de la liste des langues autorisées.

## Jetons de traduction {/* #translation-tokens */}
Placez `@@custom_text@@` autour d'un texte que vous voulez traduire par langue du frontend. Lorsque la traduction est activée, phpwcms remplace le jeton par la traduction de la langue active du frontend. Le texte du jeton est débarrassé des espaces qui l'entourent avant utilisation.

Les traductions sont stockées par langue du frontend et modifiées dans **Design** → **Traductions de template**. Le premier rendu d'un nouveau jeton crée une entrée pour la langue active avec le texte du jeton comme traduction par défaut. Dans la liste :

- La liste affiche les colonnes **Clé / Texte par défaut** et **Traduction**.
- Utilisez **Filtrer** pour afficher **Tous** les jetons, les entrées **Traduction manquante** ou **Traduit**.
- Saisissez une traduction et enregistrez-la, ou cliquez sur **Ajouter une clé** pour créer une entrée de jeton à la main.
- Supprimez un jeton avec son action de suppression.

Des limites protègent les fichiers de langue générés :

- Un jeton plus long que la longueur maximale de jeton configurée est rendu en texte brut et n'est pas écrit dans le fichier de langue. La longueur maximale par défaut est de 1024 caractères.
- Un jeton qui contient des caractères de contrôle est rendu en texte brut et n'est pas écrit dans le fichier de langue.
- Un fichier de langue qui dépasse la taille maximale de fichier configurée ne reçoit plus de nouvelles entrées. Les traductions existantes sont toujours rendues, et les nouveaux jetons sont rendus comme leur texte brut. La taille maximale par défaut est de 1 Mio.
- Les deux limites peuvent être définies sans limite dans la configuration.

:::warning
Un jeton de traduction est uniquement du texte brut. Ne placez pas de code, de HTML ni de données binaires dans le texte d'un jeton.
:::

:::note
L'analyse des blocs de langue et l'analyse des jetons de traduction sont activées par défaut. Un administrateur peut les désactiver dans **Système** → **Configuration**.
:::

:::note
Les balises de bloc de langue et les jetons de traduction sont traités tard dans le rendu de la page, après le rendu des parties de contenu.
:::

:::note
Lorsque la gestion de la langue du contenu est activée, phpwcms utilise la langue du niveau de structure ou de l'article pour résoudre le contenu.
:::

## Étapes suivantes {/* #next-steps */}
- Définir la langue d'un niveau : [Actions de niveau](../structure/02-level-actions.md).
- Définir la langue d'un article : [Créer un article](../articles/01-create-article.md).
- Traduire les métadonnées de fichiers : [Téléverser des fichiers](../files-images/02-upload-files.md).
- Parcourir les types de parties de contenu : [Parties de contenu](../content-parts/index.md).
