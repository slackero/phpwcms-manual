---
title: Panneau d'administration
description: Utilisez les menus Admin et System pour gérer les utilisateurs, la configuration et les tâches de maintenance dans le backend de phpwcms.
sidebar_position: 1
---

# Panneau d'administration

Le panneau d'administration est la zone d'administration du backend de phpwcms. Il est divisé en menus. Le menu **Administration** regroupe les pages d'administration des utilisateurs et du contenu. Le menu **Design** regroupe les pages de mise en page et de modèles. Le menu **Système** regroupe les actions de maintenance et l'éditeur de configuration.

Chaque entrée de menu n'apparaît que si votre compte possède l'autorisation correspondante. Le menu **Système** n'est visible que par les super administrateurs.

![La page Configuration sous System affichant les groupes de paramètres et les paramètres manquants](/img/manual/fr/admin-panel/01-configuration.webp)

## Menu Admin {/* #admin-menu */}

| Entrée | Rôle |
| --- | --- |
| Email Templates | Modifier les sujets, les textes et les espaces réservés des e-mails transactionnels. |
| User administration | Créer, modifier, activer et supprimer les comptes utilisateur du backend et du frontend. |
| User groups | Gérer les groupes et leurs membres ou permissions. |
| Pictures Alias | Générer des alias de fichiers pour les images. |
| File categories | Gérer les catégories de fichiers et les clés de catégorie. |
| Alias | Reconstruire les alias de structure et d'article. |
| Link & Redirect | Gérer les entrées de lien et de redirection, ainsi que les redirections 404. |

Le menu **Design** propose Page layout, Templates, Template Translations et Custom Content Parts.

## Menu System {/* #system-menu */}

Le menu **Système** contient les entrées suivantes :

| Entrée | Action |
| --- | --- |
| Flush image cache | Supprime toutes les tailles d'image générées dans le cache d'images. Les images sources ne sont pas modifiées. |
| Remove delete files | Déplace les fichiers marqués comme supprimés vers le dossier de suppression ou les supprime, selon votre paramètre de stockage. |
| System Update | Recherche une nouvelle version et lance la mise à jour. Voir [Mises à jour](../updates/01-updates.md). |
| Security Check | Analyse les répertoires de stockage, les fichiers deny et les règles du serveur, puis liste les résultats comme OK, Warning ou Problem. |
| Configuration | Compare la configuration avec la configuration par défaut fournie et modifie les valeurs. |
| phpinfo() | Affiche la version PHP, les extensions chargées et les valeurs d'environnement en lecture seule. |

Utilisez **Réparer les constats sûrs** sur la page Security Check pour créer les répertoires privés et les fichiers deny manquants. Cette action ne supprime ni ne déplace jamais les données utilisateur.

## Configuration {/* #configuration */}
**Système → Configuration** affiche la configuration actuelle à côté de la configuration par défaut fournie. La page signale les modifications avant l'écriture, vérifie la syntaxe et conserve une sauvegarde de chaque écriture.

### Modifier une valeur {/* #edit-a-value */}
1. Ouvrez **Système → Configuration**.
2. Développez le groupe de paramètres qui contient la valeur.
3. Modifiez le champ ou basculez l'interrupteur.
4. Cliquez sur **Enregistrer les valeurs**.

La page refuse l'enregistrement si la configuration a été modifiée par quelqu'un d'autre depuis son ouverture. Rechargez la page, vérifiez à nouveau la comparaison, puis soumettez une deuxième fois.

### Comparaison des paramètres {/* #settings-comparison */}
| Section | Action |
| --- | --- |
| Missing parameters | Liste les paramètres présents dans la configuration par défaut mais absents de la vôtre. Cliquez sur **Ajouter à conf.inc.php** pour les insérer. |
| No longer in the default file | Liste les paramètres présents uniquement dans votre configuration. Sélectionnez des entrées et cliquez sur **Supprimer la sélection**. |
| Values | Affiche tous les paramètres modifiables dans des groupes repliables. Cliquez sur **Enregistrer les valeurs** pour enregistrer les modifications. |

### Groupes de paramètres {/* #setting-groups */}
| Groupe | Paramètres typiques |
| --- | --- |
| Database | Valeurs de connexion à la base de données. Protégées contre la modification. |
| Site | Nom du site, domaine et interrupteurs au niveau du site. |
| Paths | Racine des documents, stockage des fichiers, répertoire des modèles et chemin de stockage. |
| Content | Valeurs par défaut du contenu et interrupteurs de traitement du contenu. |
| URLs & aliases | Réécriture d'URL, règles d'alias et redirections. Voir [Paramètres SEO](../seo-settings/01-seo-settings.md). |
| Language & charset | Langue du frontend et jeu de caractères. |
| Images & media | Moteur graphique, qualité, WebP, chargement différé et extensions multimédias. Voir [Traitement des images](../image-processing/01-image-processing.md). |
| Editor | Éditeur WYSIWYG et options de l'éditeur. |
| Cache | Délai d'expiration du cache et interrupteurs du cache hérité. Voir [Cache et performances](../cache-performance/01-cache-performance.md). |
| Security & sessions | Options de session et de sécurité. |
| Content defaults | Modèles par défaut et paramètres de contenu. |
| Output & rendering | Mode de sortie et interrupteurs de rendu. |
| Backend | Options d'affichage et de langue du backend. |
| Email | Transport des e-mails et adresses e-mail. |
| Backend dashboard support/contact | Données de support et de contact pour le tableau de bord du backend. |
| Other settings | Autres paramètres de premier niveau. |
| White Label Branding | Clé de licence et paramètres de marque. Voir [Whitelabel](../whitelabel/01-whitelabel.md). |

:::warning
- Les paramètres de base de données, la connexion administrateur et les clés protégées ne peuvent pas être modifiés, basculés ou supprimés sur cette page.
- Un répertoire de sauvegarde manquant ou non accessible en écriture bloque l'enregistrement. Vérifiez le message affiché au-dessus de la page.
:::

:::note
- Les champs secrets sont vides au chargement de la page. Laissez un champ secret vide pour conserver la valeur enregistrée.
- Sélectionnez **Supprimer la licence** et enregistrez pour supprimer la clé de licence whitelabel stockée.
- La section **Envoyer un e-mail de test** envoie un message de test avec les paramètres d'e-mail enregistrés. Un court délai s'applique entre deux envois de test.
- **Vider le cache des images** et **Supprimer les fichiers effacés** demandent une confirmation avant de s'exécuter.
:::

:::tip
Après avoir modifié les paramètres d'image, videz le cache d'images pour que les images générées soient recréées avec les nouvelles valeurs.
:::

## Voir aussi {/* #see-also */}
- [Utilisateurs et groupes d'utilisateurs](../users-usergroups/01-users-and-usergroups.md)
- [Mises à jour](../updates/01-updates.md)
- [Cache et performances](../cache-performance/01-cache-performance.md)
- [Whitelabel](../whitelabel/01-whitelabel.md)
