---
title: Paramètres SEO
description: Configurez la réécriture d'URL, les alias, les liens canoniques, le partage social et les paramètres du sitemap dans phpwcms.
sidebar_position: 1
---

# Paramètres SEO

Les paramètres de moteurs de recherche combinent des valeurs de configuration à l'échelle du site et des champs par page sur les niveaux de structure et les articles. Modifiez les valeurs à l'échelle du site dans **Système → Configuration**, dans le groupe **URL et alias**. Modifiez les valeurs par page dans le formulaire du niveau de structure et dans le formulaire d'article.

![Le groupe de paramètres URLs & aliases sur la page Configuration](/img/manual/fr/seo-settings/01-urls-aliases.webp)

## URLs et alias {/* #urls-and-aliases */}
Ouvrez **Système → Configuration** et développez **URL et alias** :

| Paramètre | Valeur par défaut | Effet |
| --- | --- | --- |
| `rewrite_url` | `1` | Active les URL réécrites. Nécessite des règles de réécriture correspondantes sur le serveur web. |
| `rewrite_ext` | `.html` | Suffixe d'URL. La valeur `/` produit des URL se terminant par une barre oblique. Utilisé uniquement tant que `rewrite_url` est activé. |
| `alias_allow_slash` | `1` | Autorise `/` dans les alias de structure et d'article. |
| `alias_allow_utf8` | `1` | Conserve les caractères spéciaux UTF-8 dans les alias. Le jeu de caractères doit être UTF-8. |
| `alias_auto_path` | `0` | Construit les alias à partir du chemin de structure, par exemple `folder/folder/article`. Nécessite `alias_allow_slash`. |
| `allow_empty_alias` | `false` | Lorsqu'il vaut `true`, laisse l'alias vide lorsque le champ est laissé vide. |
| `force301_id2alias` | `false` | Redirige les requêtes par ID d'article ou de structure vers l'alias. |
| `force301_2struct` | `false` | Redirige vers le niveau de structure lorsque celui-ci contient exactement un article. |
| `remove_empty_get_vars` | `true` | Supprime les paramètres GET vides des URL. |
| `disable_next_prev` | `false` | Supprime les balises de lien précédent et suivant de la pagination des parties de contenu. |

Modifiez les valeurs et cliquez sur **Enregistrer les valeurs**. La réécriture d'URL nécessite des règles de réécriture sur le serveur web. Demandez à votre hébergeur lorsque les URL réécrites ne se résolvent pas.

`log_404error` (par défaut `false`) journalise les accès 404 pour que vous puissiez créer des redirections à partir de ceux-ci. Il se trouve dans le groupe **Valeurs par défaut du contenu**, pas dans **URL et alias**. `reserved_alias` (vide par défaut) liste les noms d'alias qui ne doivent jamais être utilisés et appartient au groupe **Autres réglages**.

## Fonctionnement de la réécriture d'URL {/* #how-url-rewriting-works */}
Avec `rewrite_url = 1`, phpwcms construit les liens du frontend à partir de l'alias du niveau de structure ou de l'article au lieu de `index.php?alias` :

| `rewrite_ext` | URL générée pour l'alias `my/structure/article` |
| --- | --- |
| `.html` (par défaut) | `/my/structure/article.html` |
| `/` | `/my/structure/article/` |
| un autre suffixe tel que `.htm` | `/my/structure/article.htm` ; les règles serveur fournies ne réécrivent que `.html`/`.phtml`, ajoutez donc une règle de réécriture correspondante pour le suffixe |
| vide | chemin nu `my/structure/article` sans suffixe ; évitez cette valeur et définissez `rewrite_url = 0` pour désactiver la réécriture |

Avec `rewrite_url = 0`, phpwcms émet des liens simples `index.php?my/structure/article` et `rewrite_ext` n'a aucun effet. Lorsque la clé `rewrite_ext` est absente de `conf.inc.php`, phpwcms revient à `.html` (`default.inc.php:214`).

Seule l'identité de la page (l'alias) devient le chemin. Les paramètres supplémentaires tels que la pagination ou les valeurs de filtre restent sous forme de chaîne de requête normale derrière lui, par exemple `/my/structure/article/?page=2` ou `/my/structure/article.html?page=2`.

Le serveur web renvoie le chemin à phpwcms : la règle fourre-tout `RewriteRule ^(.+)/?$ ./index.php?$1` (Apache), la règle correspondante `rewrite ^/(.+)/?$ /index.php?$1` (Nginx) et la règle fourre-tout `<rule>` de `web.config` (IIS) transforment `/my/structure/article/` en `index.php?my/structure/article`. phpwcms supprime les barres obliques de début et de fin et recherche l'alias dans les tables de structure et d'articles. Les configurations serveur fournies contiennent déjà la règle, un alias correct se résout donc sans autre modification du serveur.

Le chemin de l'URL est l'alias. Un alias unique `article` produit `/article/` ; une URL à plusieurs segments telle que `/my/structure/article/` nécessite un alias contenant des barres obliques.

## URL de style répertoire sans .html {/* #directory-style-urls-without-html */}
Pour transformer `/my/structure/article.html` en `/my/structure/article/` :

1. Ouvrez **Système → Configuration** et développez **URL et alias**.
2. Définissez `rewrite_ext` sur `/`.
3. Laissez `alias_allow_slash` activé. La valeur par défaut est `1`.
4. Rendez les alias comparables à des chemins, avec l'une des deux options :
   - Activez `alias_auto_path`. phpwcms préfixe chaque alias de son chemin de structure, ainsi le niveau `my`, le niveau enfant `structure` et l'article `article` obtiennent l'alias `my/structure/article`. Exécutez ensuite **Administration → Alias** pour reconstruire les alias existants ; laissez **Enregistrer des redirections 301 depuis les anciens alias** activé.
   - Ou saisissez manuellement le chemin complet dans les champs **Alias de cette catégorie** et **Alias** de l'article, par exemple `my/structure/article`.
5. Enregistrez la configuration et rechargez une page dans le frontend.

Le frontend crée alors des liens vers `/my/structure/article/`. Les règles Apache, Nginx et IIS fournies résolvent à la fois la forme `.html` et la forme avec barre oblique sans modification. Aucune règle serveur supplémentaire n'est nécessaire pour la barre oblique finale.

### Ce qui change après la bascule {/* #what-changes-after-switching */}
- **Anciens liens `.html` :** la règle de réécriture `.html` générique supprime le suffixe et trouve encore l'alias, les anciens liens continuent donc de fonctionner mais affichent une seconde URL pour la même page. Pour les rediriger en 301, ajoutez une règle serveur avant la règle `.html` générique. Exemple Apache :

  ```apache
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteRule ^(.+)\.html$ /$1/ [R=301,L,QSA]
  ```

  Nginx et IIS nécessitent la redirection correspondante avant leur réécriture `.html` générique. **Administration → Lien & Redirection** ne traite que les requêtes qui ne se résolvent pas vers une page, il ne peut donc pas rediriger une URL `.html` encore résoluble. Le lien canonique dans l'en-tête de la page pointe déjà vers l'URL avec barre oblique.
- **Liens mixtes :** les pages dont l'alias n'a pas été reconstruit conservent leur alias à un seul segment, leurs liens émettent donc `/old-alias/` au lieu de `/my/structure/article/`. Reconstruisez les alias dans **Administration → Alias** et vérifiez l'aperçu avant de confirmer.
- **Alias avec points :** gardez l'extension et l'alias distincts. Avec `rewrite_ext = '/'`, un point final dans un alias fait partie de l'alias, pas d'une extension de fichier.
- **URL forcées :** `force301_id2alias` et `force301_2struct` redirigent vers l'URL d'alias dans la forme définie par `rewrite_ext`, ils suivent donc la bascule.

:::tip
Testez d'abord une page avec le nouveau paramètre, puis exécutez **Administration → Alias** et ajoutez les redirections 301 pour les anciennes URL `.html`.
:::

## Reconstruire les alias {/* #rebuild-aliases */}
1. Ouvrez **Administration → Alias**.
2. Choisissez de conserver le segment d'alias actuel ou de le régénérer à partir du nom de la catégorie ou du titre de l'article.
3. Laissez **Enregistrer des redirections 301 depuis les anciens alias** activé pour que les anciennes URL continuent de fonctionner.
4. Soumettez le formulaire.
5. Examinez la fenêtre d'aperçu.
6. Confirmez l'aperçu dans les 15 minutes.

L'aperçu est renouvelé si des alias ont changé entre-temps. Les anciennes entrées de redirection ne sont jamais écrasées. Les éléments dans la corbeille et la page de démarrage sont ignorés.

## Champs SEO par page {/* #per-page-seo-fields */}
Les niveaux de structure et les articles portent leurs propres champs SEO. Ouvrez le formulaire du niveau ou le formulaire de l'article dans le backend pour les modifier.

| Page | Champs | Résultat |
| --- | --- | --- |
| Structure level | Category title, alternative title, info text, keywords, page title, alias, canonical URL | Meta description, mots-clés, titre de page, lien canonique et URL du niveau. |
| Article | Article title, description, keywords, alias, canonical URL, OpenGraph switch | Meta description, mots-clés, lien canonique, données sociales et URL de l'article. |

Définissez une URL canonique explicite sur le niveau ou l'article pour remplacer le lien canonique généré. Une valeur sur l'article remplace la valeur du niveau. Activez l'interrupteur canonique à l'échelle du site dans le groupe **URL et alias** pour désactiver les balises canoniques.

## Partage social {/* #social-sharing */}
| Paramètre | Valeur par défaut | Effet |
| --- | --- | --- |
| `set_sociallink` | par type | Définit l'état par défaut du partage social pour les articles, les niveaux de structure, les actualités et les entrées de boutique. L'interrupteur de rendu active ou désactive la sortie OpenGraph. |
| `opengraph_imagesize` | `1200x630x0` | Taille de l'image de partage générée. |
| `twitter_site` | vide | Identifiant du compte du site pour la balise Twitter site. |

L'interrupteur OpenGraph par article et par niveau remplace les valeurs par défaut. L'image de partage utilise la première image sociale de l'article ou du niveau.

## Sitemap et fichiers crawler {/* #sitemap-and-crawler-files */}
- Le sitemap est généré à l'emplacement `sitemap.php` à la racine des documents. Ajoutez son URL à votre robots.txt ou à votre console de recherche.
- Un niveau ou un article n'est listé dans le sitemap que si sa case à cocher **Plan du site** est activée.
- La sortie du sitemap est mise en cache 12 heures dans le dossier de cache privé du stockage. Supprimez ce fichier pour la régénérer immédiatement.
- Les entrées de sitemap personnalisées utilisent les modèles de sitemap fournis dans le répertoire de configuration.
- Les fichiers crawler fournis à la racine des documents sont des fichiers simples. `example.robots.txt` est un exemple à copier sous le nom `robots.txt`, tandis que `ai.txt` et `llms.txt` sont des fichiers actifs. Adaptez-les à votre domaine.

:::warning
`alias_auto_path` reconstruit les alias des sous-arbres lorsque vous renommez ou déplacez un niveau.
:::

:::note
- Utilisez **Administration → Lien & Redirection** pour gérer les entrées de redirection et les redirections 404.
- La journalisation des référents de moteurs de recherche est un interrupteur de configuration distinct. Les user agents de robots ne démarrent pas de session.
:::

:::tip
Testez une modification de réécriture sur une URL avant de reconstruire tous les alias.
:::

## Voir aussi {/* #see-also */}
- [SEO Log](../modules/02-seolog.md)
- [Créer un article](../../editor/articles/01-create-article.md)
- [Arborescence de structure](../../editor/structure/01-structure-tree.md)
- [Panneau d'administration](../admin-panel/01-admin-panel.md)
