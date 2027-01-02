---
title: Parcours de l'assistant d'installation
description: "Suivez l'assistant d'installation de phpwcms page par page, de la licence et du contrôle système à la configuration finale."
sidebar_position: 2
---

# Parcours de l'assistant d'installation

L'assistant d'installation installe phpwcms dans le navigateur. Il vérifie l'environnement du serveur, crée les tables de la base de données, configure votre compte administrateur et écrit le fichier de configuration. Cette page détaille les huit pages avec des captures d'écran.

## Ce que vous allez faire {/* #what-you-will-do */}
1. Accepter la licence et passer en revue le contrôle de l'environnement.
2. Choisir l'édition et saisir la connexion à la base de données.
3. Créer le compte administrateur et configurer l'URL du site et les e-mails.
4. Confirmer les chemins, les valeurs par défaut du contenu et les ensembles de modèles.
5. Terminer avec le contrôle des permissions et supprimer le répertoire `setup`.

## Avant de commencer {/* #before-you-start */}
- Les fichiers phpwcms sont téléversés et la configuration du serveur web est en place. Voir [Installer phpwcms](01-install.md).
- Vous disposez de l'hôte, du nom, de l'utilisateur et du mot de passe de la base de données.
- L'utilisateur de la base de données peut créer des tables, et la base de données elle-même peut être créée par l'assistant si elle est absente.
- Les pages sont accessibles via HTTPS. La barre de progression en haut affiche les huit étapes et met en évidence l'étape en cours.

## 1. Licence {/* #1-license */}
Ouvrez `https://<your-site>/setup/index.php`. La première page affiche la GNU General Public License. Faites défiler la zone de licence jusqu'à la fin ; la case à cocher ne devient active qu'à ce moment.

1. Faites défiler le texte de la licence jusqu'en bas.
2. Cochez **I have read and accept the GNU General Public License**.
3. Cliquez sur **I Agree & Continue**.

![La page de licence avec la case GPL cochée et le bouton de continuation](/img/manual/install/01-license.webp)

:::note
phpwcms refuse d'exécuter l'assistant tant que `include/config/conf.inc.php` existe. Une installation est alors signalée comme bloquée sur cette page. Supprimez le fichier pour relancer la configuration ou rendez-vous sur la page de connexion.
:::

## 2. Contrôle système {/* #2-system-check */}
L'assistant inspecte le serveur et affiche des badges verts pour chaque exigence satisfaite. Il vérifie le serveur web, la version de PHP (8.5 ou version ultérieure), l'extension MySQLi et le pilote client, ainsi que la bibliothèque sodium.

![Les contrôles de base de l'environnement avec des badges de statut verts](/img/manual/install/02-system-check.webp)

Sous les contrôles de base, l'assistant liste les outils de traitement des images et les formats qu'ils prennent en charge. Au moins un moteur est nécessaire pour les vignettes. Imagick, la ligne de commande ImageMagick, GraphicsMagick, GD et NetPBM sont détectés séparément.

![Les outils d'image détectés et leurs formats pris en charge](/img/manual/install/02b-system-check-tools.webp)

Passez en revue les autres recommandations : extensions PHP telles que curl, mbstring, intl, openssl, zip et fileinfo, ainsi que la limite de mémoire et les tailles de téléversement. Les avertissements ne bloquent pas l'installation. L'assistant ne s'arrête que si `setup/setup.conf.inc.php` n'est pas accessible en écriture ; suivez l'indication de la page pour corriger les permissions.

Cliquez sur **Continue**.

## 3. Édition {/* #3-edition */}
Choisissez l'édition :

- **Standard Edition** — l'édition GPL gratuite. Laissez la clé de licence vide. C'est le choix normal.
- **Whitelabel Edition** — saisissez la clé de licence whitelabel signée que vous avez reçue. L'assistant valide la clé et affiche le titulaire de licence, le domaine et la date d'expiration.

Cliquez sur **Start Setup**.

![La sélection de l'édition avec Standard Edition et le champ facultatif de clé whitelabel](/img/manual/install/03-edition.webp)

## 4. Base de données {/* #4-database */}
Saisissez les détails de connexion à la base de données. L'assistant garde la page ouverte et dévoile la section suivante après chaque **Save & Continue**.

| Champ | Ce qu'il faut saisir |
| --- | --- |
| **Host & Port** | Hôte et port du serveur de base de données ; les serveurs locaux utilisent généralement `localhost` et `3306`. |
| **DB Username** | Utilisateur de la base de données. |
| **DB Password** | Mot de passe de cet utilisateur. |
| **Database Name** | Nom de la base de données. Elle est créée automatiquement si elle n'existe pas. |
| **Table Prefix** | Préfixe de toutes les tables phpwcms ; la valeur par défaut `phpwcms` convient. |
| **Persistent Connection** | Laissez désactivé, sauf si votre hébergeur recommande les connexions MySQL persistantes. |

![Le formulaire de connexion à la base de données rempli](/img/manual/install/04-database.webp)

1. Saisissez les détails de connexion et cliquez sur **Save & Continue**. L'assistant se connecte et affiche la version de MySQL ou MariaDB détectée.
2. Dans **Language & Charset Settings**, choisissez la langue frontend par défaut et cochez toutes les langues prises en charge par votre site. La collation est définie sur `utf8mb4_unicode_ci` ; les nouvelles installations utilisent toujours UTF-8 avec `utf8mb4`. Cliquez sur **Save & Continue**.

![Paramètres de langue et de jeu de caractères avec l'anglais sélectionné comme langue par défaut](/img/manual/install/05-database-language.webp)

3. Dans **Database Schema Initialization**, laissez **Create initial phpwcms database tables** coché et cliquez sur **Save & Continue**. L'assistant signale la création réussie des tables.

La section **Superuser Administrator Settings** apparaît maintenant. Créez votre compte administrateur du backend :

| Champ | Ce qu'il faut saisir |
| --- | --- |
| **Admin Full Name** | Nom affiché, par exemple `Webmaster`. |
| **Admin Username** | Nom de connexion. |
| **Password**, **Repeat Password** | Un mot de passe fort ; les deux saisies doivent correspondre. |
| **Admin Email** | Adresse qui reçoit les e-mails système et les liens de récupération du mot de passe. |

![Les tables créées et le formulaire du compte administrateur](/img/manual/install/06-admin-account.webp)

4. Renseignez le compte et cliquez sur **Save & Continue**. L'assistant confirme l'administrateur enregistré et remplace le bouton par **Continue to Step 3**.
5. Cliquez sur **Continue to Step 3**.

:::tip
Conservez le nom de la base de données et le préfixe des tables. Vous n'aurez besoin des deux qu'en cas de restauration d'une sauvegarde ou de modification ultérieure des tables.
:::

## 5. URL du site et e-mails {/* #5-site-url-and-email */}
L'assistant détecte l'URL et le fuseau horaire de votre site. Acceptez les valeurs détectées, sauf si le site se trouve derrière un proxy ou utilise une URL publique canonique ; dans ce cas, saisissez l'URL publique.

| Champ | Ce qu'il faut saisir |
| --- | --- |
| **Site Basis URL** | Adresse publique du site. Laissez vide pour utiliser l'URL détectée. |
| **PHP Timezone** | Fuseau horaire du serveur pour les dates et heures. |
| **From / Reply-To Email** | Adresse d'expéditeur pour les e-mails système ; utilisez une adresse de votre domaine. |
| **From / Reply-To Name** | Nom de l'expéditeur. |
| **Mail Transport** | `PHP mail()`, **SMTP Server** ou `UNIX sendmail`. SMTP est le choix fiable pour la plupart des hébergeurs. |
| **SMTP Host & Port**, **Encryption**, **SMTP Username / Password** | Affichés lorsque SMTP est choisi. Activez **Use SMTP Authentication** lorsque le serveur exige une connexion. |

Cliquez sur **Save & Continue**.

![Les paramètres d'URL du site, de fuseau horaire et de transport du courrier](/img/manual/install/07-site-email.webp)

:::note
La plupart des problèmes d'envoi proviennent du transport du courrier. En cas de doute, laissez `PHP mail()` sélectionné et passez ultérieurement à SMTP dans **Système → Configuration**, sous **Email**. La page de configuration comporte une action **Envoyer un e-mail de test**.
:::

## 6. Chemins internes et stockage {/* #6-internal-paths-and-storage */}
Les noms de chemin sont préremplis et ne nécessitent une modification que pour des serveurs particuliers ou une installation dans un sous-répertoire. Les valeurs de chemin ne doivent ni commencer ni se terminer par une barre oblique.

| Champ | Valeur par défaut | Fonction |
| --- | --- | --- |
| **Document Root** | Chemin du serveur détecté | Chemin serveur de la racine du site. |
| **phpwcms Subdirectory** | vide | Nom du dossier d'installation lorsque phpwcms n'est pas dans la racine du site. |
| **File Archive Directory** | `filearchive` | Stockage privé des fichiers. |
| **Template Directory** | `template` | Modèles du site. |
| **FTP Upload Directory** | `upload` | Zone de téléversement FTP. |
| **Private Storage Directory** | `../phpwcms-storage` | Dossier hors de la racine du site pour les fichiers temporaires, le cache, les journaux, les sauvegardes et les téléversements de formulaires. |
| **CDN Image URL** | vide | Domaine CDN facultatif pour les images rendues. |

![Les chemins internes et les paramètres de stockage privé](/img/manual/install/08-paths.webp)

Cliquez sur **Save & Continue**. L'assistant crée l'arborescence du stockage privé si elle est absente et s'arrête lorsque le répertoire ne peut pas être créé ou n'est pas accessible en écriture.

## 7. Valeurs par défaut du contenu et des médias {/* #7-content-and-media-defaults */}
Définissez les limites de base et choisissez les ensembles de modèles :

| Champ | Signification |
| --- | --- |
| **Max File Upload Size** | Taille maximale de téléversement en octets. |
| **Content Column Width** | Largeur de base de la colonne de contenu en pixels. |
| **Thumbnail Dimensions** | Taille des vignettes de liste. |
| **Preview Dimensions** | Taille des images d'aperçu et des fenêtres surgissantes. |
| **Session Timeout** | Durée de vie de la session du backend en secondes. |
| **Template Sets & Page Layouts** | Mises en page cochées qui sont installées comme modèles de mise en page ; chaque ensemble moderne propose **Full width**, **Left sidebar** et **Right sidebar**. |
| **Install mPDF addon and enable frontend PDF export** | Facultatif ; télécharge l'extension mPDF depuis la version GitHub correspondante et active la sortie PDF. Un échec du téléchargement n'arrête pas la configuration. |
| **Graphics Engine** | Moteur d'image utilisé pour les vignettes. La liste indique les moteurs installés et recommandés. |
| **CLI Library Path** | Répertoire des binaires ImageMagick ou GraphicsMagick lorsqu'un moteur en ligne de commande est choisi. |
| **JPEG Quality**, **WebP Quality** | Qualité de sortie entre 25 et 100. |
| **Sharpen Level** | Force de l'accentuation pour les moteurs ImageMagick et GraphicsMagick. |

![Les limites de contenu et la sélection des ensembles de modèles](/img/manual/install/09-media-defaults.webp)

Les trois mises en page **Bootstrap 5** sont cochées par défaut. La première mise en page sélectionnée devient le modèle par défaut. Vous pourrez installer plus tard des mises en page d'autres ensembles de modèles en sélectionnant l'ensemble dans le modèle de mise en page ; la sélection de l'assistant ne fait qu'amorcer les modèles de mise en page.

![Les autres ensembles de modèles, l'option d'export PDF et les paramètres du moteur graphique](/img/manual/install/09b-media-template-sets.webp)

Cliquez sur **Save & Continue**.

## 8. Finalisation et contrôle des permissions {/* #8-finalization-and-permissions-check */}
La dernière page vérifie les répertoires publics et l'arborescence du stockage privé et affiche un badge vert **Writable (OK)** pour chacun. Cliquez pour finaliser. L'assistant écrit `include/config/conf.inc.php`, initialise les fichiers de configuration de l'installation à partir de leurs modèles `dist.*` et installe les modèles de mise en page sélectionnés.

![La page de finalisation avec tous les répertoires accessibles en écriture et l'état de la configuration](/img/manual/install/10b-finalize-status.webp)

Le **Configuration Status** confirme que `conf.inc.php` a été écrit dans `include/config/`. La bannière **ATTENTION** vous rappelle de supprimer ou de sécuriser le répertoire `setup`. Utilisez **Go to Login** pour vous connecter.

## Ce que l'assistant écrit {/* #what-the-wizard-writes */}
| Cible | Contenu |
| --- | --- |
| `include/config/conf.inc.php` | La configuration complète basée sur vos saisies. Elle n'est écrite que si le fichier n'existe pas. |
| `include/config/conf.indexpage.inc.php`, `conf.template_default.inc.php`, `feeds.ini.php`, `sitemap.custom.ini`, `sitemap.custom.php` | Copies d'installation initialisées à partir de leurs modèles `dist.*`. Les fichiers existants ne sont jamais écrasés. |
| `.htaccess` | Créé à partir de `_.htaccess` lorsque la racine du site ne contient pas de `.htaccess`. |
| `setup/setup.conf.inc.php` | État de travail de l'assistant ; supprimé après la finalisation. |
| `include/vendor-mpdf/` | Extension mPDF facultative lorsqu'elle est sélectionnée. |
| Base de données | Les tables initiales, le compte administrateur et les modèles de mise en page sélectionnés. |

## Relancer l'assistant {/* #re-running-the-wizard */}
- L'état de l'assistant réside dans `setup/setup.conf.inc.php` ; vous pouvez donc quitter l'assistant et le reprendre.
- Pour recommencer sur un serveur en production, supprimez `include/config/conf.inc.php`. Les tables existantes de la base de données sont alors détectées et réutilisées ; l'assistant ne les supprime pas.
- Lorsque le navigateur ne peut pas écrire le fichier de configuration, la page de finalisation propose de le télécharger. Placez-le vous-même à l'emplacement `include/config/conf.inc.php`. Le téléchargement du fichier verrouille l'assistant ; supprimez la ligne `$NO_ACCESS = true;` de `setup/setup.conf.inc.php` pour le réactiver.

## Ce que vous avez appris {/* #what-you-learned */}
- Ce que chaque page de l'assistant vérifie et enregistre.
- Quels champs de l'assistant comptent pour un site public : URL, fuseau horaire, transport du courrier, chemin du stockage privé et ensembles de modèles.
- Quels fichiers l'assistant écrit et lesquels il laisse intacts.
- Comment redémarrer l'assistant en toute sécurité.

## Étapes suivantes {/* #next-steps */}
- [Configuration et environnement](07-configuration.md) — fichiers de configuration, stockage privé et bases de l'environnement.
- [Se connecter au backend](02-login.md) — connexion avec le nouveau compte administrateur.
- [Arborescence des répertoires](08-directory-structure.md) — emplacement de chaque fichier installé.
