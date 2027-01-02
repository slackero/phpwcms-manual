---
title: Installer phpwcms
description: "Préparez le serveur, téléversez les fichiers et démarrez l'assistant d'installation pour une nouvelle installation de phpwcms 2.x."
sidebar_position: 1
---

# Installer phpwcms

Cette page prépare une nouvelle installation de phpwcms 2.x : exigences du serveur, fichiers, permissions et paramètres du serveur web. Une fois les fichiers en place, poursuivez avec le [parcours illustré de l'assistant d'installation](06-install-wizard.md).

## Ce que vous allez faire {/* #what-you-will-do */}
1. Vérifier l'environnement du serveur.
2. Télécharger et téléverser les fichiers phpwcms.
3. Configurer le serveur web et les permissions des répertoires.
4. Ouvrir l'assistant d'installation et terminer l'installation.
5. Supprimer le répertoire `setup`.

## Avant de commencer {/* #before-you-start */}
phpwcms 2.x ne fonctionne que sur une infrastructure actuelle. Vérifiez auprès de votre hébergeur avant de téléverser les fichiers.

| Domaine | Exigence |
| --- | --- |
| Serveur web | Apache 2.4, Nginx ou IIS avec prise en charge de PHP |
| PHP | 8.5 ou version ultérieure |
| Base de données | MySQL 5.5+ ou MariaDB 10.4+, base de données et utilisateur créés |
| Traitement des images | Au moins l'un des outils suivants : Imagick, ImageMagick CLI, GraphicsMagick, GD2 ou NetPBM |
| Disque | Assez d'espace pour les téléversements plus un répertoire de stockage privé hors de la racine web |
| HTTPS | Recommandé ; exécutez l'assistant d'installation via HTTPS direct |

Les extensions PHP requises sont `intl`, `gd`, `iconv`, `mbstring`, `mysqli`, `fileinfo`, `xmlreader`/`libxml`/`dom`/`simplexml`, `openssl`, `zip`, `zlib` et `ctype` ; `curl` et `bcmath` sont nécessaires pour les API externes et l'export PDF facultatif. L'assistant d'installation les vérifie toutes pour vous sur sa deuxième page.

:::tip
Les utilisateurs de Docker peuvent ignorer la configuration de PHP et de la base de données et démarrer directement la pile fournie. Voir [Exécuter la pile Docker fournie](#run-the-bundled-docker-stack).
:::

## Exécuter la pile Docker fournie {/* #run-the-bundled-docker-stack */}
Le dépôt source de phpwcms fournit une pile de développement locale complète dans `docker-compose.yml`. Il s'agit d'un environnement de développement : ne l'exposez pas tel quel en production.

1. Clonez le dépôt et entrez dans le répertoire.
2. Démarrez la pile :

   ```bash
   docker compose up -d
   ```

3. Ouvrez l'assistant d'installation à l'adresse `http://localhost:8080/setup/index.php`.
4. À l'étape de la base de données, saisissez l'hôte `db`, le port `3306`, la base de données `phpwcms`, l'utilisateur `phpwcms` et le mot de passe `phpwcmspassword`.
5. Terminez l'assistant et connectez-vous à l'adresse `http://localhost:8080/`.

| Service | Port sur l'hôte | Fonction |
| --- | --- | --- |
| `web` | `8080` | phpwcms sur Apache avec le dépôt monté en liaison sur `/var/www/html` |
| `nginx` | `8082` | Le même code via nginx et PHP-FPM, pour vérifier les règles nginx fournies |
| `db` | `3307` | MariaDB 10.11 avec le jeu de caractères par défaut `utf8mb4` |
| `phpmyadmin` | `8081` | Interface de base de données ; hôte `db`, port `3306` |
| `mailpit` | `8026` web, `1026` SMTP | Capture tous les e-mails sortants ; la pile route PHP `mail()` vers lui |

Les volumes nommés `db_data` et `phpwcms_storage` conservent la base de données et le répertoire de stockage privé. Le répertoire web est votre copie de travail : les modifications du code source y apparaissent immédiatement. `docker compose down` arrête la pile et conserve les volumes ; ajoutez `-v` pour les supprimer et repartir d'une installation propre.

:::note
Les images Docker fournissent PHP 8.5 avec les extensions requises, Imagick avec prise en charge en lecture seule des formats PDF/EPS/PS/XPS, les outils en ligne de commande pour les images et le routage du courrier vers Mailpit. Le courrier sortant arrive donc dans l'interface web Mailpit à l'adresse `http://localhost:8026` au lieu d'être envoyé sur Internet.
:::

:::warning
Ces valeurs (`rootpassword`, `phpwcmspassword`, Mailpit sans authentification) sont des valeurs de développement par défaut. Ne les réutilisez jamais sur un serveur accessible depuis Internet.
:::

## Télécharger et téléverser les fichiers {/* #download-and-upload-the-files */}
1. Téléchargez une archive de version phpwcms 2.x depuis les [versions phpwcms](https://github.com/slackero/phpwcms/releases). Les archives de version incluent le répertoire vendor de Composer : aucune étape de compilation n'est nécessaire.
2. Extrayez l'archive et téléversez l'arborescence complète sur votre espace web, soit dans la racine du site, soit dans un sous-répertoire tel que `www.example.com/phpwcms/`.
3. Conservez les noms de répertoires tels quels. Sur les serveurs Linux, les noms de fichiers sont sensibles à la casse.

Installer depuis une copie Git plutôt que depuis une archive de version nécessite une étape supplémentaire. Exécutez `composer install --no-dev --optimize-autoloader` avec PHP 8.5 dans le répertoire de la copie avant de lancer l'assistant.

L'organisation du paquet est décrite sur [Arborescence des répertoires](08-directory-structure.md).

## Configurer le serveur web {/* #configure-the-web-server */}
phpwcms fournit des fichiers de configuration de serveur prêts à l'emploi à la racine du paquet :

| Serveur | Fichier dans le paquet | Utilisation |
| --- | --- | --- |
| Apache | `_.htaccess` | Renommez-le ou copiez-le en `.htaccess`. L'assistant d'installation crée `.htaccess` à partir de ce fichier lorsqu'il n'existe pas. |
| Nginx | `nginx.conf` | Adaptez les règles pour votre bloc serveur. |
| IIS | `web.config` | Utilisez-le comme configuration du site. |

Les règles de réécriture pour les URL conviviales font partie de ces fichiers. Si vous exploitez votre propre `.htaccess`, conservez les exclusions de répertoires pour `include/`, `img/`, `template/`, `content/`, `upload/`, `filearchive/` et `picture/`. Sans elles, les URL réécrites perturbent les actions du backend et les ressources.

Les règles fournies bloquent aussi l'accès direct aux fichiers de configuration, aux éléments internes de `include/`, aux répertoires de modèles privés et à l'exécution de PHP dans les dossiers de téléversement. Ne les supprimez pas. Laissez les règles en place et n'adaptez que ce dont votre serveur a besoin.

## Définir les permissions des répertoires {/* #set-directory-permissions */}
L'utilisateur PHP doit pouvoir écrire dans ces emplacements. La propriété par l'utilisateur du serveur web vaut mieux que des permissions largement ouvertes ; `chmod 777` n'est pas nécessaire.

| Chemin | Fonction |
| --- | --- |
| `content/images/`, `content/rss/`, `content/pages/` | Ressources frontend publiques et vignettes générées |
| `filearchive/` | Stockage privé des fichiers distribué via des téléchargements |
| `upload/` | Zone de téléversement FTP |
| `template/` et `template/template_lang/` | Modèles du site et traductions |
| `include/config/` | L'assistant écrit `conf.inc.php` et les fichiers de configuration de l'installation |
| `include/` | Uniquement lorsque l'extension PDF facultative est installée pendant la configuration |
| `setup/setup.conf.inc.php` | Fichier d'état de travail de l'assistant |
| Répertoire de stockage privé | Par défaut `../phpwcms-storage` à côté de la racine du site ; l'assistant le crée avec des permissions restrictives |

Le stockage privé se trouve hors de la racine du site afin que les fichiers temporaires, caches, journaux, sauvegardes et fichiers de formulaire téléversés ne soient jamais servis directement. Si le répertoire parent de la racine de votre site n'est pas accessible en écriture, saisissez un chemin absolu pour le stockage privé à l'étape des chemins de l'assistant.

## Exécuter l'assistant d'installation {/* #run-the-setup-wizard */}
1. Ouvrez `https://<your-site>/setup/index.php` dans un navigateur.
2. Si `/setup/` redirige vers la racine du site, le fichier `setup/index.html` fourni passe avant `setup/index.php` dans l'ordre des fichiers d'index du serveur ; ouvrez plutôt le chemin complet `setup/index.php`.
3. Suivez les huit pages de l'assistant. Chaque étape est documentée avec des captures d'écran dans le [parcours de l'assistant d'installation](06-install-wizard.md).
4. Ayez à portée de main les identifiants de la base de données et le mot de passe administrateur. L'assistant crée la base de données si elle n'existe pas et crée les tables initiales.

![L'assistant d'installation phpwcms commence par l'étape de licence](/img/manual/install/01-license.webp)

## Après l'installation {/* #after-installation */}
1. Supprimez tout le répertoire `setup` du serveur ou bloquez-y l'accès au niveau du serveur web. La dernière page de l'assistant vous le rappelle.
2. Vérifiez que `include/config/conf.inc.php` n'est pas lisible depuis le navigateur. Les règles de serveur fournies le bloquent ; ouvrez l'URL une fois pour vérifier.
3. Ouvrez `https://<your-site>/login.php` et connectez-vous avec le compte administrateur que vous avez créé.
4. Exécutez **Système → Contrôle de sécurité** et corrigez les éventuels problèmes sûrs proposés.
5. Poursuivez avec [Se connecter au backend](02-login.md) et la [Visite du backend](03-backend-tour.md).

:::warning
Ne laissez jamais un répertoire `setup` accessible sur un serveur public. Un visiteur pourrait relancer l'installateur sur une installation en fonctionnement.
:::

## Ce que vous avez appris {/* #what-you-learned */}
- Quelles exigences d'environnement nécessite une installation de phpwcms 2.x.
- Quels fichiers et répertoires doivent être accessibles en écriture et quelles parties du paquet restent intactes.
- Où se trouve le répertoire de stockage privé et pourquoi il se situe hors de la racine web.
- Comment démarrer l'assistant d'installation et quoi nettoyer ensuite.

## Étapes suivantes {/* #next-steps */}
- [Parcours de l'assistant d'installation](06-install-wizard.md) — chaque page de l'assistant avec captures d'écran et explication des champs.
- [Configuration et environnement](07-configuration.md) — ce que l'assistant écrit et où se trouvent les paramètres.
- [Mises à jour](../administrator/updates/01-updates.md) — maintenez l'installation à jour.
