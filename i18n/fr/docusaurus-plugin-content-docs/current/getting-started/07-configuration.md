---
title: Configuration et environnement
description: "Découvrez où phpwcms stocke sa configuration, quels fichiers l'assistant d'installation crée et quels paramètres d'environnement comptent pour un site stable."
sidebar_position: 3
---

# Configuration et environnement

La plupart des paramètres de phpwcms se modifient dans le backend sous **Système → Configuration**. Certains éléments résident plutôt dans des fichiers : le fichier de configuration généré, les paramètres de modèles propres à l'installation, le répertoire de stockage privé et les règles du serveur web. Cette page explique comment ces éléments s'articulent.

## Ce que vous allez faire {/* #what-you-will-do */}
- Comprendre quels fichiers de configuration existent et lesquels vous appartiennent.
- Découvrir ce que contient le répertoire de stockage privé.
- Vérifier l'environnement du serveur et les règles qui le protègent.
- Trouver les paramètres qui n'existent que dans `conf.inc.php`.

## Où se trouve la configuration {/* #where-configuration-lives */}
| Emplacement | Ce qui s'y trouve | Qui le modifie |
| --- | --- | --- |
| **Système → Configuration** | Paramètres quotidiens : valeurs du site, chemins, cache, images, e-mail, SEO et valeurs par défaut de l'éditeur | Les administrateurs dans le backend |
| `include/config/conf.inc.php` | La configuration complète générée par l'assistant d'installation. Elle contient chaque valeur du backend et des interrupteurs supplémentaires sans champ dans le backend | L'assistant d'installation, puis des modifications manuelles si nécessaire |
| `include/config/dist.conf.inc.php` | Le modèle de configuration fourni ; il documente chaque clé et chaque valeur par défaut | Les versions de phpwcms uniquement |
| `include/config/conf.template_default.inc.php` | Classes, balisage et formats de date utilisés par les modèles | Copie de l'installation ; à modifier pour un changement de balisage global du site |
| `include/config/conf.indexpage.inc.php` | Copie lisible des paramètres de la page d'accueil | Réécrit par le backend ; ne jamais modifier à la main |
| `include/config/feeds.ini.php`, `sitemap.custom.ini`, `sitemap.custom.php`, `iptc.inc.php` | Noms des flux, URL personnalisées du plan de site et valeurs par défaut IPTC | À modifier sur place |
| Stockage privé (`storage_path`) | Fichiers temporaires, cache, journaux, sauvegardes et fichiers de formulaire téléversés | phpwcms à l'exécution |

L'assistant d'installation écrit `conf.inc.php` et initialise les fichiers d'installation à partir de leurs modèles `dist.*`. Le programme de mise à jour n'écrase jamais `conf.inc.php` ni les fichiers propres à l'installation dans `include/config/`. Un fichier que vous supprimez à cet endroit n'est pas recréé par les mises à jour.

:::tip
Considérez `include/config/conf.inc.php` comme des données du site : sauvegardez-le à chaque mise à jour et tenez-le hors du contrôle de version lorsqu'il contient des mots de passe de base de données.
:::

## Fichiers de configuration propres à l'installation {/* #installation-owned-configuration-files */}
Ces fichiers sont initialisés une seule fois par l'assistant d'installation à partir des modèles `dist.*` fournis à côté d'eux. Les copies existantes ne sont jamais écrasées et les mises à jour les laissent intacts.

- `conf.indexpage.inc.php` — reflet des paramètres de la page d'accueil. Dès que le niveau d'index existe dans la base de données, le backend est la source de vérité et réécrit ce fichier à chaque enregistrement.
- `conf.template_default.inc.php` — valeurs par défaut des modèles telles que les classes du corps de page, le balisage des images et les formats de date. Il appartient à l'installation et survit aux mises à jour.
- `feeds.ini.php` — configuration des flux.
- `sitemap.custom.ini` et `sitemap.custom.php` — URL et entrées personnalisées pour le plan de site XML.

`iptc.inc.php` est facultatif et n'est pas créé par l'assistant. Copiez `include/config/dist.iptc.inc.php` vers `include/config/iptc.inc.php` lorsque vous avez besoin de valeurs par défaut de métadonnées IPTC ; l'exécution ne charge que ce nom exact.

Pour modifier les valeurs par défaut des modèles pour une seule mise en page ou un seul niveau de structure, ne modifiez pas le fichier global. Utilisez plutôt un fichier de remplacement. Le répertoire du site `template/inc_settings/template_default/` est consulté avant les paramètres de l'ensemble de modèles, et les paramètres propres à un niveau se sélectionnent dans le champ **Paramètres** du niveau. Voir [Valeurs par défaut des modèles](../integrator/templates/04-template-defaults.md) pour l'ordre de chargement, les clés et le tableau `settings`.

## Stockage privé {/* #private-storage */}
Le répertoire de stockage privé se situe hors de la racine du site. Son emplacement par défaut est `../phpwcms-storage` à côté de votre répertoire web ; l'assistant crée cette arborescence avec des permissions restrictives et les règles de serveur fournies bloquent l'accès web.

| Dossier | Utilisation |
| --- | --- |
| `tmp/` | Fichiers temporaires, fichiers temporaires mPDF et marqueurs de révision tels que `r565.checked.tmp` |
| `cache/` | Données en cache telles que le fichier du plan de site XML |
| `log/` | Journaux, dont `phpwcms_db_error.log` lorsque la journalisation de la base de données est activée |
| `backup/` | Sauvegardes de base de données et de fichiers créées par le programme de mise à jour intégré |
| `form/` | Fichiers téléversés via des formulaires, servis uniquement par des liens signés |

Modifiez l'emplacement dans **Système → Configuration**, sous **Chemins**, ou dans `$phpwcms['storage_path']`. Le répertoire doit rester hors de la racine du site et être accessible en écriture à l'utilisateur PHP. Ne le pointez jamais vers `content/`.

:::warning
Les anciennes instructions de phpwcms 1.x mentionnent `content/tmp`, `content/log` et `content/cache`. Ces chemins appartiennent à l'architecture 1.x. En 2.x, tout cela réside dans le répertoire de stockage privé.
:::

## Bases de l'environnement serveur {/* #server-environment-basics */}
- **PHP 8.5 ou version ultérieure** est requis. Les versions antérieures ne sont pas prises en charge par la branche 2.x.
- **Base de données :** MySQL 5.5+ ou MariaDB 10.4+ avec une base de données `utf8mb4`. L'assistant crée une base de données absente et définit la collation sur `utf8mb4_unicode_ci`.
- **Moteur d'image :** Imagick est recommandé. ImageMagick, GraphicsMagick, GD2 et NetPBM fonctionnent comme alternatives. Choisissez le moteur dans **Système → Configuration**, sous **Images et médias** ; le changer nécessite de vider le cache d'images.
- **Limite de mémoire :** le redimensionnement avec GD2 nécessite plusieurs octets par pixel. Pour les gros téléversements, augmentez `memory_limit` ou passez à Imagick. L'interrupteur `gd_memcheck_off` désactive la vérification préalable de la mémoire ; n'utilisez-le que lorsque vous savez que le serveur dispose de suffisamment de mémoire.
- **Sessions :** la gestion des sessions propre à PHP est utilisée. Les sessions frontend sont désactivées, sauf si la connexion frontend est utilisée.
- **HTTPS :** servez le backend via HTTPS et gardez le schéma de l'URL du site cohérent. Des schémas mélangés provoquent des erreurs CSRF dans les actions du backend.

## Configuration du serveur web {/* #web-server-configuration */}
Le paquet contient des ensembles de règles correspondants pour Apache (`_.htaccess`), Nginx (`nginx.conf`) et IIS (`web.config`). Ils remplissent trois fonctions :

1. Réécrire les URL conviviales vers phpwcms.
2. Bloquer l'accès direct aux éléments internes de `include/`, aux fichiers de configuration, aux fichiers cachés (dot files), aux dossiers de modèles privés (`tmpl/`, `custom/`, `module/`) et au dossier de stockage privé.
3. Refuser l'exécution de PHP dans `content/`, `upload/`, `filearchive/`, `picture/` et `template/`, tout en gardant accessibles les points d'accès navigateur voulus, tels que les scripts d'action du backend et le service d'images redimensionnées.

Conservez les exclusions des vrais répertoires (`include/`, `img/`, `template/`, `content/`, `upload/`, `filearchive/`) dans vos règles de réécriture. Sans elles, les URL réécrites perturbent les actions du backend et les ressources.

Pour Nginx, adaptez le bloc serveur de `nginx.conf` ; les règles Apache équivalentes se trouvent dans `.htaccess`.

## Paramètres qui n'existent que dans `conf.inc.php` {/* #settings-that-live-only-in-confincphp */}
De nombreux interrupteurs n'ont pas de champ dans le backend. Modifiez-les dans `include/config/conf.inc.php` ; les commentaires de `include/config/dist.conf.inc.php` décrivent chaque clé et sa valeur par défaut. Les plus utiles :

| Paramètre | Fonction |
| --- | --- |
| `site` | URL du site. Laissez vide pour la détecter à partir de la requête ; définissez-la pour les proxys ou les URL canoniques. |
| `root` | Nom du sous-répertoire lorsque phpwcms n'est pas installé dans la racine du site. |
| `storage_path` | Emplacement du répertoire de stockage privé. |
| `trusted_hosts`, `trusted_proxies` | Noms d'hôtes canoniques et plages CIDR des proxys ou CDN dont les en-têtes transférés peuvent être acceptés. |
| `login.php` | Nom du script de connexion au backend. Le renommer nécessite des règles de serveur correspondantes. |
| `set_article_active`, `set_category_active`, `set_news_active` | `0` crée d'abord les nouveaux articles, niveaux ou entrées d'actualités masqués, ce qui rend la rédaction plus sûre. |
| `frontend_edit` | `1` ajoute des liens directs d'édition dans le backend pour les utilisateurs connectés. |
| `render_device` | `1` active les conditions d'appareil telles que `<!--if:mobile-->…<!--/if-->` dans les modèles. |
| `js_in_body` | `1` déplace les balises script juste avant `</body>`. |
| `preserve_image_name` | Conserve le nom de fichier d'origine pour les fichiers d'images redimensionnées. |
| `responsive` | `1` conserve les images à la largeur demandée au lieu de les limiter à la largeur de la colonne de contenu. |
| `reserved_alias`, `force301_id2alias`, `force301_2struct`, `canonical_off` | Protection des alias, redirections canoniques et comportement de la balise canonique. Voir [Paramètres SEO](../administrator/seo-settings/01-seo-settings.md). |
| `log_404error`, `db_errorlog` | Journalise les accès 404 pour l'éditeur de redirections et consigne les requêtes et erreurs de base de données dans le dossier de journaux privé. Désactivez les deux après le diagnostic. |
| `parse_html_mode` | Contrôle le moment où la couche de balisage du texte et les paires de remplacement personnalisées s'exécutent : `before` (par défaut), `after` ou `before+after`. |
| `enable_GDPR` | Anonymise les adresses IP stockées et prend en charge la gestion du consentement. Activé par défaut. |
| `SMTP_*` | Transport du courrier, y compris OAuth2 pour Microsoft 365 et Google. Privilégiez le groupe **Email** dans **Système → Configuration** ; voir [Conseils et dépannage de l'administrateur](../tips/administrator-tips.md). |

### Mode d'édition frontend {/* #frontend-edit-mode */}
Avec `frontend_edit = 1` dans `conf.inc.php`, phpwcms ajoute de petits liens d'édition dans le frontend lorsqu'un utilisateur du backend est connecté dans le même navigateur. Le lien porte un jeton CSRF et ouvre la page correspondante du backend dans une nouvelle fenêtre (`target="backend"`).

- Les administrateurs (mode 2) obtiennent des liens vers l'article, son résumé, le niveau de structure, chaque partie de contenu, les entrées d'actualités et les parties de contenu des modules.
- Les éditeurs (mode 1) obtiennent les mêmes types de liens, mais les liens des parties de contenu et des modules n'apparaissent que pour les articles qui leur appartiennent.
- Les visiteurs anonymes et les navigateurs sans session backend ne voient aucun lien d'édition, même lorsque l'interrupteur est activé.

Les liens utilisent les classes `fe-link fe-<type>` et chargent `frontend_edit.css` ainsi qu'une feuille de style FontAwesome dans la page. Désactivez l'interrupteur pour les sites en production lorsque les éditeurs n'ont pas besoin de ces liens.

:::caution
N'activez pas `enable_deprecated`, `allow_cntPHP_rt` ou `enable_inline_php` à la légère. Les balises obsolètes sont des fonctionnalités supprimées, et le PHP en ligne accorde l'exécution complète de PHP à quiconque peut modifier du contenu. Voir [Passer de phpwcms 1.x](../tips/migrating-from-1x.md).
:::

## Modifier `conf.inc.php` en toute sécurité {/* #editing-confincphp-safely */}
1. Téléchargez une copie du fichier avant de le modifier.
2. Enregistrez-le en UTF-8 brut sans marque d'ordre d'octet (BOM). Le fichier doit commencer par `<?php` ; aucune ligne vide ni espace avant.
3. Gardez une syntaxe PHP valide ; une erreur de syntaxe produit une page blanche. N'activez temporairement l'affichage des erreurs que pendant le diagnostic : voir [Dépannage](../tips/troubleshooting.md).
4. Téléversez le fichier puis rechargez le backend ou le frontend.
5. Supprimez ensuite les lignes de débogage temporaires et conservez la sauvegarde avec les données du site, pas dans la racine web.

:::note
La plupart des paramètres peuvent être modifiés dans le backend. Utilisez d'abord **Système → Configuration** et ne modifiez le fichier que pour les clés sans champ. Les modifications effectuées dans le backend sont aussi enregistrées dans `conf.inc.php` : gardez donc votre sauvegarde à jour avant de modifier le fichier à la main.
:::

## Ce que vous avez appris {/* #what-you-learned */}
- Quels fichiers de configuration existent, qui les écrit et lesquels survivent aux mises à jour.
- Ce que contient le répertoire de stockage privé et où il se trouve.
- Quelles exigences de serveur comptent et quelles règles protègent l'installation.
- Quels paramètres nécessitent encore de modifier `conf.inc.php`.

## Étapes suivantes {/* #next-steps */}
- [Arborescence des répertoires](08-directory-structure.md) — la structure complète des fichiers d'une installation.
- [Panneau d'administration](../administrator/admin-panel/01-admin-panel.md) — les groupes de configuration dans le backend.
- [Se connecter au backend](02-login.md) — première connexion après l'installation.
