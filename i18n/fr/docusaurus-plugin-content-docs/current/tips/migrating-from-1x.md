---
title: Passer de phpwcms 1.x
description: "Associez les anciens chemins, balises et fonctionnalités de phpwcms 1.x à phpwcms 2.x : emplacements des fichiers, balises de remplacement obsolètes, PHP en ligne, changements d'éditeur et modules."
sidebar_position: 6
---

# Passer de phpwcms 1.x

La plupart des anciennes astuces communautaires, pages wiki et réponses de forum décrivent phpwcms 1.x. Avant d'en suivre une, consultez cette page : les chemins ont changé, certaines balises de remplacement sont obsolètes et le PHP en ligne est désactivé par défaut. Cette page associe l'ancien monde à phpwcms 2.x.

## Ancien chemin, nouveau chemin {/* #old-path-new-path */}

| phpwcms 1.x | phpwcms 2.x |
| --- | --- |
| `config/phpwcms/conf.inc.php` | `include/config/conf.inc.php` |
| `include/inc_conf/` | `include/config/` |
| `include/inc_conf/conf.template_default.inc.php` | `include/config/conf.template_default.inc.php` |
| `phpwcms_template/inc_css/frontend.css` | `template/inc_css/frontend.css` |
| `phpwcms_template/inc_cntpart/` | `template/inc_cntpart/` |
| `phpwcms_template/inc_script/` | `template/inc_script/` |
| `include/inc_script/frontend_init/`, `frontend_render/` | `template/inc_script/frontend_init/`, `template/inc_script/frontend_render/` |
| `template/inc_default/*.tmpl` | `template/sets/legacy/tmpl/*.tmpl` pour les mises en page existantes ; les nouvelles mises en page utilisent un jeu de modèles |
| `template/inc_default/startup.php` | `template/startup.php` |
| `picture/upload/` et `content/images/` pour les vignettes | `content/images/` pour les images générées ; `filearchive/` pour les fichiers téléversés |
| `content/tmp/`, `content/log/`, `content/cache/` | Répertoire de stockage privé : `storage_path/tmp/`, `log/`, `cache/` |
| `content/form/` | Répertoire de stockage privé : `storage_path/form/` |
| URL `image_resized.php` | `img/cmsimage.php/WIDTHxHEIGHTxCROPxQUALITY/ID.ext` (les URL héritées sont réécrites à la sortie) |
| scripts personnalisés `config/phpwcms/` | Gardez les scripts dans `template/inc_script/` ; rien n'appartient à `include/config/` sauf les fichiers de configuration |

Le guide de migration du dépôt couvre la mise à niveau de la base de données et des fichiers : [Mises à jour](../administrator/updates/01-updates.md).

## Balises de remplacement et PHP en ligne {/* #replacement-tags-and-inline-php */}

- **Balises de navigation et d'image obsolètes** — `{NAV_ROW}`, `{NAV_LIST}`, `{NAV_LIST_TOP}`, `{NAV_TABLE_SIMPLE}`, `{NAV_TABLE_COLUMN}`, `{RANDOM:…}`, `{IMAGE:…}`, `{IMAGE_LEFT:…}`, `{IMAGE_RIGHT:…}` — ne s'affichent que lorsque `enable_deprecated` est activé. Ne l'activez pas en production. Remplacez-les par `{NAV_LIST_UL}`, des modèles de parties de contenu et des parties de contenu d'image. Voir [Balises de remplacement](../integrator/replacement-tags/01-overview.md).
- **Anciens scripts d'aide** tels que `{NEWX}`, `{RELATEDX}`, `{XBROWSE…}`, `[imgx=…]` et `[downloadx…]` sont des scripts utilisateur issus du wiki. Leurs fonctionnalités sont intégrées : `{NEW:…}`, `{RELATED:…}`, `{BROWSE:…}`, `[img=ID]` et `[download=ID]`.
- **PHP en ligne dans le contenu** — `[PHP]…[/PHP]`, `{PHP:file}` et `{PHPVAR:…}` sont désactivés par défaut. Ils ne s'exécutent que lorsque `allow_cntPHP_rt = 1` et `enable_inline_php = true` sont tous deux définis dans `conf.inc.php`. `enable_inline_php` accorde l'exécution complète de PHP à quiconque peut modifier le contenu ; ne l'activez jamais sur un site avec plusieurs éditeurs. Utilisez plutôt un modèle de partie de contenu ou un script frontend.
- **Inclusions externes** — `{URL:…}` nécessite `enable_url_rptag = true`. Les inclusions distantes via `{PHP:…}` nécessitent `allow_remote_URL = 1`. Les deux sont désactivées par défaut.
- **Balises de date** — `{DATEX_…}` était un script utilisateur. Utilisez les balises intégrées `{DATE:<format>}` et `{NOW:<format>}`.
- **Modifications CSS des modèles dans le backend** — l'éditeur CSS du backend a disparu. Modifiez les fichiers CSS dans `template/inc_css/` ou dans le jeu de modèles actif et sélectionnez-les dans le modèle de mise en page.

## Changements d'éditeur {/* #editor-changes */}

- L'éditeur WYSIWYG par défaut est **TinyMCE 8**. CKEditor 4 reste sélectionnable comme éditeur hérité dans le profil utilisateur. FCKeditor a disparu ; les anciens conseils de configuration FCK ne s'appliquent plus.
- Le navigateur de fichiers et d'images de l'éditeur ouvre le centre de fichiers phpwcms via `filebrowser.php` et `articlebrowser.php`. L'ancien nom de paramètre `FCK_FileBrowser` contrôle toujours cela.
- Les paragraphes vides et sauts de ligne finaux de l'éditeur sont supprimés à l'enregistrement avec `wysiwyg_strip_trailing`.
- L'ancien générateur de formulaire e-mail est hérité. Utilisez la [partie de contenu Formulaire](../editor/content-parts/25-form.md) actuelle.

## Clés de configuration qui ont changé {/* #configuration-keys-that-changed */}

| Ancienne clé | phpwcms 2.x |
| --- | --- |
| `imagick`, `imagick_path`, `use_gd2` | `image_library` (`GD2`, `Imagick`, `ImageMagick`, `GraphicsMagick`, `NetPBM`) et `library_path` |
| `compress_page` | Disparue ; la compression du serveur web gère gzip et Brotli |
| `gt_mod` et module Graphical Text | Disparus ; `{GT:…}` n'existe plus |
| `phpmyadmin` | Disparu ; utilisez l'outil de base de données de votre hébergeur |
| `cache_enabled`, `cache_timeout`, table `phpwcms_cache` | Pas de table de cache de pages. `cache_timeout` n'envoie que des en-têtes de cache HTTP. Voir [Cache et performances](../administrator/cache-performance/01-cache-performance.md) |
| `allow_cntPHP_rt` seul pour le PHP en ligne | Nécessite aussi `enable_inline_php = true` ; non recommandé |
| `$phpwcms['site'] = 'http://'.$_SERVER['SERVER_NAME'].'/'` | Laissez `site` vide pour la détection automatique ; définissez `trusted_hosts` pour plusieurs domaines |
| Modification manuelle de `conf.indexpage.inc.php` | Modifiez le niveau Home dans le backend ; le fichier est un miroir |
| `enable_deprecated = true` pour restaurer des fonctionnalités | Ne l'activez pas ; migrez vers les balises actuelles |

## Modules et modules complémentaires {/* #modules-and-add-ons */}

Les modules communautaires et les modules complémentaires du wiki de l'ère 1.x ne sont pas compatibles avec 2.x. Les modules fournis — boutique, calendrier, newsletter, publicités, carnet d'adresses, glossaire, journal SEO, statistiques et import de flux — se configurent dans le backend sous **Modules** ; voir [Modules administrateur](../administrator/modules/index.md).

## Exemples de scripts frontend {/* #frontend-script-examples */}

Les anciens extraits de wiki et de forum qui déposaient un fichier dans `include/inc_script/frontend_init/` ou `frontend_render/` décrivent toujours la bonne idée. En 2.x :

- Les dossiers sont `template/inc_script/frontend_init/` et `template/inc_script/frontend_render/`.
- Beaucoup d'extraits autrefois populaires sont désormais fournis comme exemples prêts dans les sous-dossiers `disabled/`. Consultez [Recettes de scripts frontend](frontend-scripts.md) avant de porter du code.
- MooTools et `initMootools()` n'existent plus ; les jeux de modèles apportent leur propre framework JavaScript ou des éléments `<details>` natifs.

## Prérequis PHP {/* #php-requirements */}

Chaque série de phpwcms cible une génération de PHP :

| phpwcms | PHP |
| --- | --- |
| 2.0.x (développement actuel) | 8.5 ou plus récent |
| 1.12.x (stable) | 8.2 ou plus récent |
| 1.9.x (hérité) | 7.4 ou plus récent |

Un serveur avec une version PHP plus ancienne ne peut pas exécuter 2.x. Mettez d'abord PHP à niveau, ou restez sur la série correspondante. Les anciens conseils 1.x sur les erreurs de mise à niveau de PHP 5.5 ou 5.6 ne s'appliquent plus.

## Ce que vous avez appris {/* #what-you-learned */}

- Où les fichiers, la configuration et les valeurs par défaut des modèles 1.x ont été déplacés.
- Quelles anciennes balises de remplacement et quels scripts d'aide sont remplacés par des fonctionnalités intégrées.
- Pourquoi le PHP en ligne et le mode obsolète doivent rester désactivés.
- Quels changements d'éditeur et de module importent lors de la migration du contenu.

## Étapes suivantes {/* #next-steps */}

- [Dépannage](troubleshooting.md)
- [Mises à jour](../administrator/updates/01-updates.md)
- [Configuration et environnement](../getting-started/07-configuration.md)
