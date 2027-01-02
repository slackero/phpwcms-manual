---
title: Dépannage
description: "Diagnostiquez les problèmes les plus courants de phpwcms 2.x : pages blanches, headers already sent, erreurs de mémoire, échecs de mise à jour, images manquantes, boucles de connexion et articles disparus."
sidebar_position: 5
---

# Dépannage

La plupart des problèmes phpwcms ont un petit ensemble de causes. Cette page recense les cas récurrents du forum d'assistance et montre comment les diagnostiquer avec les chemins et outils de phpwcms 2.x.

## Page frontend ou backend blanche {/* #blank-frontend-or-backend-page */}

Effectuez ces vérifications dans l'ordre :

1. **Un `index.html` de remplacement dans la racine des documents.** Les serveurs web chargent `index.html` avant `index.php`. Supprimez un `index.html` fourni par l'hébergeur dans la racine web et rechargez le site.
2. **Version de PHP.** phpwcms 2.x nécessite PHP 8.5 ou plus récent. Vérifiez la version de PHP servie par votre hébergeur.
3. **Affichage des erreurs PHP.** Une erreur fatale PHP dont l'affichage est masqué produit une page blanche. Activez temporairement l'affichage des erreurs en ajoutant ces lignes à la fin de `include/config/conf.inc.php` :

```php
error_reporting(E_ALL);
ini_set('display_errors', '1');
```

Rechargez la page, notez l'erreur et retirez les lignes ensuite. Le journal d'erreurs PHP du serveur fonctionne de la même manière et reste actif.

4. **Erreur de syntaxe de configuration.** Un point-virgule ou une guillemet manquante dans `include/config/conf.inc.php` produit une page blanche. Comparez avec votre sauvegarde ou restaurez-la.
5. **Fichiers manquants.** Si le backend se charge mais que le frontend est blanc, vérifiez que le modèle de mise en page affecté à la page de démarrage existe et que le répertoire du jeu de modèles sélectionné est présent.

## « Headers already sent » ou redirections cassées {/* #headers-already-sent-or-broken-redirects */}

`Cannot modify header information – headers already sent` signifie qu'une sortie est survenue avant que phpwcms puisse envoyer des en-têtes.

- Vérifiez les fichiers que vous avez modifiés en dernier : `include/config/conf.inc.php`, les fichiers de remplacement de modèle, les scripts dans `template/inc_script/frontend_init/` et `frontend_render/`.
- Enregistrez les fichiers PHP en UTF-8 simple sans BOM. Un BOM avant `<?php` compte comme une sortie.
- Aucune ligne vide ni espace avant `<?php` ou après un `?>` fermant.
- Les scripts personnalisés ne doivent rien afficher ni imprimer ; ils modifient `$content['all']` à la place.

## Mémoire insuffisante lors du redimensionnement d'images {/* #out-of-memory-while-resizing-images */}

Le message apparaît généralement lorsque GD2 redimensionne une grande image source.

1. Augmentez `memory_limit` de PHP sur le serveur ou dans votre panneau d'hébergement.
2. Préférez le moteur Imagick dans **Système → Configuration**, sous **Images et médias**.
3. Videz le cache d'images après avoir changé de moteur.
4. Ne définissez `gd_memcheck_off` que lorsque vous savez que le serveur dispose de suffisamment de mémoire ; il ignore la pré-vérification mémoire de phpwcms avant le redimensionnement.

## Actions du backend qui échouent silencieusement, connexion qui renvoie vers le frontend {/* #backend-actions-fail-silently-login-redirects-back-to-the-frontend */}

Les erreurs de base de données sont masquées au frontend par défaut.

1. Définissez `$phpwcms['db_errorlog'] = true;` dans `include/config/conf.inc.php`.
2. Reproduisez le problème : connectez-vous, enregistrez un niveau de structure ou supprimez un utilisateur.
3. Lisez le fichier journal `phpwcms_db_error.log` dans le dossier `log/` du répertoire de stockage privé.
4. Corrigez l'erreur SQL signalée, par exemple un `AUTO_INCREMENT` manquant ou une table avec le mauvais moteur, puis désactivez à nouveau la journalisation.

Vérifiez aussi que le répertoire de stockage privé est accessible en écriture et que le préfixe de table de `conf.inc.php` correspond aux tables existantes.

## La mise à jour échoue ou le backend renvoie une erreur 500 après une mise à jour {/* #update-fails-or-the-backend-returns-error-500-after-an-update */}

1. Vérifiez les révisions de base de données en attente. Elles s'exécutent à la connexion suivante au backend ; déconnectez-vous complètement et reconnectez-vous.
2. Si la connexion échoue toujours, supprimez les fichiers de marqueur de révision obsolètes `r*.checked.tmp` dans le dossier `tmp/` du répertoire de stockage privé, puis reconnectez-vous. Ils se trouvent sous `storage_path`, pas dans `content/tmp`.
3. Activez `$phpwcms['db_errorlog'] = true;` et lisez le journal dans le dossier privé `log/`.
4. N'importez pas un ancien vidage de base de données dans une installation plus récente ; le schéma ne correspond plus.
5. Pour des problèmes plus importants, utilisez la restauration de version précédente dans **Système → Mise à jour du système** ou restaurez votre propre sauvegarde. Voir [Mises à jour](../administrator/updates/01-updates.md).

## Déconnecté avec « CSRF check failed » {/* #kicked-out-with-csrf-check-failed */}

Le jeton de sécurité ne correspondait pas, généralement à cause de différences de schéma ou d'hôte.

- Connectez-vous via l'URL exacte que vous avez configurée, systématiquement avec `https://`.
- Laissez `$phpwcms['site']` vide pour que phpwcms détecte l'URL du site, ou saisissez la vraie URL HTTPS.
- Lorsque plusieurs noms d'hôte atteignent l'installation, listez les noms canoniques dans `$phpwcms['trusted_hosts']`.
- Vérifiez les cookies : le backend a besoin de cookies de session fonctionnels. Assurez-vous que votre navigateur les accepte pour le domaine.
- Une génération d'image défaillante peut interrompre une page du backend avant le rendu du champ de jeton ; corrigez aussi les erreurs d'image.

## Un article ou une page a disparu ou renvoie 404 {/* #an-article-or-page-disappeared-or-returns-404 */}

1. **Dates de l'article :** ouvrez l'article et vérifiez ses champs de date de début et de fin. Un article hors de la fenêtre de dates est masqué ; une date de fin passée fait disparaître la page. Les anciennes versions de phpwcms 1.x définissaient une date de fin par défaut dix ans après la création, ce qui causait exactement cela. Les nouveaux articles 2.x n'ont pas de date de fin par défaut.
2. **Visibilité :** vérifiez que le niveau et l'article sont actifs et publics dans l'arborescence de structure.
3. **Entrées de redirection :** vérifiez dans **Administration → Lien & Redirection** s'il existe une redirection correspondant à l'URL.
4. **Cache du navigateur :** si vous avez changé des redirections ou des URL, testez dans un autre navigateur ou videz le cache ; les navigateurs mémorisent les redirections 301.
5. **Règles d'URL conviviales :** vérifiez que vos exclusions `.htaccess` pour les vrais répertoires sont intactes.

## Les vignettes sont manquantes {/* #thumbnails-are-missing */}

1. Ouvrez directement une URL de test : `/img/cmsimage.php/100x100x1x90/<file-id>.jpg`.
2. Aucune sortie d'image signifie que le moteur graphique est indisponible, que la taille n'est pas autorisée par `cmsimage_settings` ou que les permissions de fichier sont incorrectes.
3. Vérifiez que `content/images/` est accessible en écriture.
4. Videz le cache d'images après avoir changé de moteur ou de paramètres de qualité ou de taille.
5. Les URL héritées `image_resized.php` sont réécrites à la sortie ; utilisez les liens `cmsimage.php` pour les nouveaux contenus.

## Le CSS personnalisé ou les ressources renvoient 404 après un déplacement ou une mise à jour {/* #custom-css-or-assets-return-404-after-moving-or-updating */}

- Vérifiez les permissions et la propriété des fichiers ; les fichiers copiés sans permission de lecture ne sont pas servis.
- Vérifiez le nom exact du fichier sous Linux : les noms de fichier tiennent compte de la casse.
- Les feuilles de style sélectionnées dans le modèle de mise en page sont recherchées dans `template/inc_css/`. Les ressources des jeux de modèles se trouvent dans `template/sets/<slug>/`.
- Videz le cache du navigateur ; `cache_timeout` peut envoyer des en-têtes de cache de longue durée.

## Boucle de connexion frontend ou « session not writable » {/* #frontend-login-loop-or-session-not-writable */}

- PHP doit pouvoir écrire les fichiers de session ; vérifiez `session.save_path` de PHP dans votre panneau d'hébergement.
- Laissez le nom de session non défini dans `conf.inc.php` ; phpwcms dérive un nom de cookie par installation.
- La [partie de contenu Connexion frontend](../editor/content-parts/34-frontend-login.md) utilise les sessions PHP. Vérifiez que PHP peut démarrer des sessions et écrire les fichiers de session.
- Servez le site sur un seul schéma et un seul hôte pour que le cookie de session reste valide.

## Les modifications ne sont pas visibles dans le navigateur {/* #changes-are-not-visible-in-the-browser */}

phpwcms rend chaque page à nouveau, un ancien contenu visible vient donc généralement du cache du navigateur ou d'un proxy.

- Vérifiez les en-têtes de réponse : `cache_timeout` envoie `Cache-Control: public, max-age=…`.
- Définissez `cache_timeout` sur `0` dans **Système → Configuration**, sous **Cache**, sauf si vous voulez des pages en cache.
- Les anciennes tailles d'image persistent jusqu'à l'exécution de **Système → Vider le cache des images**.

## Les e-mails n'arrivent pas {/* #mail-does-not-arrive */}

Voir la section e-mail des [Conseils pour l'administrateur](administrator-tips.md#mail-delivery-and-smtp) : vérifiez l'adresse From et SPF/DKIM, testez avec **Envoyer un e-mail de test**, essayez d'abord le port 25 sans chiffrement, puis 587 avec STARTTLS ou 465 avec SSL, et activez `SMTP_DEBUG` pour la sortie du protocole.

## Toujours bloqué {/* #still-stuck */}

- Activez temporairement les interrupteurs de débogage : `db_errorlog`, `log_404error`, affichage des erreurs. Désactivez-les tous après le diagnostic.
- Comparez avec les [pages de référence](../index.md) de la fonctionnalité concernée.
- Demandez sur le [forum d'assistance phpwcms](https://forum.phpwcms.org/) en indiquant la version de phpwcms, la version de PHP, les étapes de reproduction et le message d'erreur exact.

## Voir aussi {/* #see-also */}

- [Conseils pour l'administrateur](administrator-tips.md)
- [Passer de phpwcms 1.x](migrating-from-1x.md)
- [Cache et performances](../administrator/cache-performance/01-cache-performance.md)
- [Mises à jour](../administrator/updates/01-updates.md)
