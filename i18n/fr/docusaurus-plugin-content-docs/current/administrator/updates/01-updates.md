---
title: Mises à jour
description: Recherchez les nouvelles versions de phpwcms, appliquez la mise à jour intégrée et restaurez une version précédente depuis la page System Update.
sidebar_position: 1
---

# Mises à jour

Utilisez **Système → Mise à jour du système** pour rechercher une nouvelle version de phpwcms et l'appliquer. La page affiche la version installée, la dernière version disponible, les notes de version, l'historique des mises à jour et les actions de restauration.

![La page System Update avec les versions installée et disponible](/img/manual/fr/updates/01-system-update.webp)

## Avant de mettre à jour {/* #before-you-update */}
Sauvegardez votre base de données et vos fichiers avant chaque mise à jour. Conservez les deux sauvegardes en dehors du serveur web.

1. Exportez un vidage complet de la base de données.
2. Copiez ces fichiers dans un emplacement sûr en dehors du serveur web :
   - le fichier de configuration `conf.inc.php`
   - le répertoire des modèles
   - le répertoire de stockage des fichiers
   - le répertoire du cache d'images
   - le dossier temporaire du stockage privé
3. Enregistrez une liste du contenu de l'installation actuelle pour prouver ce que vous aviez.

Le programme de mise à jour intégré crée sa propre sauvegarde dans le dossier de sauvegarde du stockage privé sur le même serveur. Cette sauvegarde aide au retour arrière mais ne protège pas contre une panne du serveur. Copiez aussi une copie hors de l'hôte.

## Rechercher une mise à jour {/* #check-for-an-update */}
1. Ouvrez **Système → Mise à jour du système**.
2. Lisez **Version installée** et **Version disponible**.
3. Cliquez sur **Rechercher une mise à jour** pour récupérer à nouveau les données de la dernière version.

La page récupère les informations de version depuis GitHub à la première visite et conserve le résultat pour la session. Si la récupération échoue, vérifiez la connexion Internet et la disponibilité de l'API GitHub, ou réessayez plus tard.

## Appliquer une mise à jour {/* #apply-an-update */}
1. Ouvrez **Système → Mise à jour du système** et confirmez qu'une mise à jour est disponible.
2. Lisez les notes de version.
3. Cliquez sur **Sauvegarder & mettre à jour maintenant**.
4. Confirmez la boîte de dialogue.

Le programme de mise à jour effectue ces étapes :

1. Vide la base de données dans le dossier de sauvegarde.
2. Télécharge le paquet de version depuis GitHub et vérifie sa liste de fichiers.
3. Planifie les fichiers ajoutés, modifiés et supprimés. Il ignore `include/config/`, `include/vendor-mpdf/`, `filearchive/`, `content/`, `upload/`, `setup/` et certains fichiers racine (`.htaccess`, `robots.txt`). Les fichiers de modèles font partie de la version et sont mis à jour.
4. Applique les modifications de fichiers en mode maintenance.
5. Met à jour le schéma de la base de données.
6. Enregistre l'exécution dans **Historique des mises à jour**.

Le programme de mise à jour nécessite :
- une version de phpwcms supérieure à 2.0.0
- aucune migration de base de données en attente ou échouée
- l'extension PHP `zip`
- un répertoire de sauvegarde accessible en écriture

Lorsque des migrations sont en attente, connectez-vous une fois au backend pour les exécuter avant la mise à jour. Les installations en version 2.0.0 ou antérieure utilisent le script de mise à niveau autonome ou une mise à niveau manuelle par archive.

Le panneau System Update n'a pas de champ de chemin de stockage privé. Modifiez `storage_path` dans le groupe de configuration **Chemins** lorsque la racine de stockage configurée n'est pas accessible en écriture.

## Fonctionnement du système de mise à jour {/* #how-the-update-system-works */}
Chaque version de phpwcms joint deux archives à sa version GitHub :

- l'**archive de version complète** avec tous les fichiers et les dépendances Composer, et
- une **archive incrémentielle** nommée `phpwcms-<version>-changes-from-<previous>.zip` qui ne contient que les fichiers modifiés plus un fichier `DELETE-THESE.txt` listant les fichiers à supprimer.

Le programme de mise à jour intégré télécharge le paquet de version complet pour la version cible, vérifie sa liste de fichiers par rapport au manifeste signé et applique le plan de fichiers. Les modifications de base de données sont livrées sous forme de petits scripts de révision (`rNNN`). Les révisions en attente s'exécutent automatiquement à la connexion suivante au backend ; c'est pourquoi une nouvelle mise à jour peut vous demander de vous reconnecter.

## Mettre à jour les installations anciennes {/* #update-older-installations */}
Les installations en phpwcms 2.0.0 ou antérieure, y compris les mises à niveau depuis les séries 1.x, ne peuvent pas utiliser le programme de mise à jour intégré à l'application. Mettez-les à jour avec le programme de mise à niveau autonome :

1. Sauvegardez la base de données et les fichiers comme décrit ci-dessus.
2. Téléchargez `setup/upgrade.php` depuis le [dépôt phpwcms](https://github.com/slackero/phpwcms/blob/v2-dev/setup/upgrade.php) et placez-le à côté de l'installation ou exécutez-le depuis la ligne de commande.
3. Exécutez le script avec PHP 8.5, dans le navigateur ou via la CLI. Il crée son propre vidage de base de données et sa propre sauvegarde de fichiers, applique les modifications de fichiers et exécute les révisions de base de données en attente.
4. Les mises à niveau depuis phpwcms 1.x n'ont pas de manifeste de mise à jour ; le script nécessite l'option `--allow-unverified` pour celles-ci.

:::tip
Pour un passage de 1.x à 2.x, mettez d'abord à niveau une copie locale, vérifiez le résultat, puis échangez les dossiers. Le guide détaillé se trouve dans la documentation du dépôt sur les mises à jour.
:::

## Mise à jour manuelle avec les archives de version {/* #manual-update-with-the-release-archives */}
Lorsque le serveur ne peut pas joindre GitHub ou que le programme de mise à jour est indisponible, mettez à jour manuellement :

1. Décompressez l'archive incrémentielle par-dessus l'installation, ou remplacez les fichiers de l'installation par l'archive de version complète en conservant `include/config/conf.inc.php`, vos dossiers de contenu et vos propres modèles.
2. Supprimez chaque fichier listé dans `DELETE-THESE.txt`.
3. Connectez-vous au backend pour que les révisions de base de données en attente s'exécutent.

Conservez vos propres modèles dans `template/inc_cntpart/`, `template/inc_css/` et `template/inc_settings/` et ne modifiez jamais sur place les fichiers de jeux de modèles fournis ni les exemples fournis. Le programme de mise à jour et l'archive incrémentielle remplacent ces fichiers fournis.

## Après une mise à jour {/* #after-an-update */}
1. Reconnectez-vous si la mise à jour a modifié le cookie de session.
2. Ouvrez **Système → Contrôle de sécurité** et exécutez **Réparer les constats sûrs**. Les mises à jour ignorent `content/`, `upload/`, `filearchive/` et `include/config/`, les fichiers de protection de ces répertoires ne sont donc pas actualisés automatiquement.
3. Vérifiez la page de démarrage du frontend, une connexion au backend, le centre de fichiers et un téléversement d'image.
4. Videz le cache d'images si la mise à jour a modifié le traitement des images.
5. Lisez les notes de version pour les étapes manuelles de suivi.

## Problèmes de mise à jour {/* #update-problems */}
- **Mise à jour bloquée ou erreur 500 après une mise à jour :** des marqueurs de révision obsolètes dans le dossier `tmp/` du stockage privé peuvent bloquer la mise à niveau de la base de données. Supprimez les fichiers `r*.checked.tmp` à cet endroit, déconnectez-vous et reconnectez-vous. Voir [Dépannage](../../tips/troubleshooting.md#update-fails-or-the-backend-returns-error-500-after-an-update).
- **Un fichier que vous avez personnalisé a été écrasé :** les personnalisations appartiennent à vos propres fichiers. Restaurez le fichier depuis votre sauvegarde et enregistrez-le sous un nouveau nom ; voir [Conseils pour l'intégrateur](../../tips/integrator-tips.md#keep-layout-markup-in-files).
- **Une balise obsolète ne fonctionne plus :** les balises obsolètes sont des fonctionnalités supprimées et restent désactivées par défaut. Remplacez-les par des balises actuelles ; voir [Passer de phpwcms 1.x](../../tips/migrating-from-1x.md).

## Quelle version PHP pour quelle série de versions {/* #which-php-version-for-which-release-line */}
| Série phpwcms | PHP |
| --- | --- |
| 2.0.x (développement actuel) | 8.5 ou plus récent |
| 1.12.x (stable) | 8.2 ou plus récent |
| 1.9.x (hérité) | 7.4 ou plus récent |

Sur les hébergeurs avec une version PHP plus ancienne, passez à une série de versions compatible avec la version PHP disponible. Une mise à niveau de PHP nécessite une version de phpwcms qui la prend en charge ; ne modifiez pas les fichiers du cœur fournis.

## Restaurer une version précédente {/* #restore-a-previous-version */}
1. Ouvrez **Système → Mise à jour du système**.
2. Trouvez l'exécution de la mise à jour dans **Historique des mises à jour**.
3. Cliquez sur **Restaurer la version précédente**.
4. Confirmez la boîte de dialogue.

La restauration est proposée pour les lignes disposant d'une sauvegarde de fichiers stockée. La restauration recopie les fichiers sauvegardés et marque l'exécution comme annulée. Restaurez la base de données depuis votre propre sauvegarde lorsque le schéma doit aussi revenir en arrière.

## Mode maintenance {/* #maintenance-mode */}
Pendant les modifications de fichiers, le site fonctionne en mode maintenance. L'indicateur expire automatiquement après 15 minutes. Après une mise à jour échouée, l'indicateur reste actif pour qu'un état défaillant ne soit pas exposé. Cliquez sur **Quitter le mode maintenance** après avoir corrigé la cause.

:::note
- Les mises à jour préservent votre configuration et les fichiers appartenant à l'installation.
- Le programme de mise à jour préserve `robots.txt`.
- Le dossier de sauvegarde contient un vidage de base de données gzippé, une copie miroir des fichiers et une liste des fichiers modifiés avec leurs empreintes. Il est protégé par un fichier deny.
- Une vérification de l'espace disque libre s'exécute avant la mise à jour. Une exécution s'interrompt lorsqu'il reste moins de 10 Mo libres.
:::

:::warning
Si une mise à jour est refusée pour une signature de manifeste invalide, ne contournez pas la vérification. Vérifiez la source de la version.
:::

:::tip
Après une mise à jour, videz les dossiers temporaire et de cache du stockage privé et videz le cache d'images lorsque le traitement des images a changé.
:::

## Voir aussi {/* #see-also */}
- [Panneau d'administration](../admin-panel/01-admin-panel.md)
- [Cache et performances](../cache-performance/01-cache-performance.md)
- [Stockage des fichiers](../file-storage/01-file-storage.md)
- [Dépannage](../../tips/troubleshooting.md)
- [Passer de phpwcms 1.x](../../tips/migrating-from-1x.md)
