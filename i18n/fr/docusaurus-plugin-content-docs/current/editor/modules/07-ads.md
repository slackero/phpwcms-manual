---
title: Bannières publicitaires
description: Créer des campagnes de bannières et des emplacements publicitaires, puis afficher les bannières sur le frontend avec le code de bannière.
sidebar_position: 7
---

# Bannières publicitaires

Le module Banner ads gère les campagnes de bannières et les emplacements publicitaires. Un emplacement publicitaire est l'espace sur une page. Une campagne fournit le média de bannière et l'URL cible. Ouvrez **Modules** dans le menu principal et choisissez **Banner ads**.

![Backend Banner ads avec Create new campaign, Create ad place et les onglets Campaign et Banner ads format](/img/manual/fr/ads/01-ads.webp)

## Créer un emplacement publicitaire {/* #create-an-ad-place */}
1. Ouvrez **Modules** > **Banner ads**.
2. Cliquez sur **Create ad place**.
3. Saisissez l'**Ad place title**.
4. Sélectionnez un **Banner ads format**, par exemple Leaderboard ou Banner. La taille en pixels provient du format.
5. Remplissez **HTML prefix** et **HTML suffix** lorsque la sortie a besoin de balisage d'enveloppe.
6. Laissez **Activated** activé et cliquez sur **Save & close**.
7. Copiez le **banner code** et collez-le dans un article ou un modèle là où la bannière doit apparaître.

:::tip
Pour le code de bannière, collez-le à la position où la publicité doit apparaître.
:::

## Créer une campagne {/* #create-a-campaign */}
1. Ouvrez **Modules** > **Banner ads** et cliquez sur **Create new campaign**.
2. Saisissez le **Title of campaign** et sélectionnez l'**Ad place**.
3. Saisissez l'**Target URL** et choisissez la fenêtre **Target**, par exemple `_blank`.
4. Définissez le début dans **When** et la fin dans **To**.
5. Saisissez **Max. views**, **Max. clicks** et **Max. views/visitor** pour limiter la diffusion.
6. Choisissez l'**Ad type** et téléversez ou saisissez le média.
7. Remplissez **ALT text**, **TITLE text**, **Background color** et **Border color** si nécessaire.
8. Laissez **Activated** activé et cliquez sur **Save & close**.

:::warning
Le téléversement et la sélection de fichiers médias ne sont possibles que lorsque vous créez une nouvelle campagne.
:::

Le formulaire stocke aussi une note **Annotations** et une option de copie **Save entry as duplicate**.

## Champs de campagne {/* #campaign-fields */}
| Champ | Rôle |
| --- | --- |
| Title of campaign | Nom interne de la campagne. |
| Ad place | Emplacement où la campagne est diffusée. La taille de l'emplacement est affichée en lecture seule. |
| Target URL | Cible du lien de la bannière. |
| Target | Fenêtre dans laquelle le lien s'ouvre : `_blank`, `_top`, `_self` ou `_parent`. |
| When / To | Date et heure de début et de fin de diffusion. |
| Limit to | Limites de diffusion : **Max. views**, **Max. clicks** et **Max. views/visitor** avec un comptage **Unique (cookie)**. |
| Ad type | **Image**, **Video**, **HTML**, **HTML5 Package** ou **Remote HTML**. |
| Media | Image (`gif`, `jpg`, `jpeg`, `png`, `webp`), vidéo (`mp4`, `webm`) ou paquet zip HTML5 avec fichier CSS facultatif. |
| HTML | HTML brut pour les campagnes **HTML** et **Remote HTML**. |
| ALT text / TITLE text | Attributs de l'image. |
| Background color / Border color | Couleurs de la boîte d'enveloppe. |
| Annotations | Note interne. |
| Activated | État de la campagne. |
| Save entry as duplicate | Stocke une copie à l'enregistrement. |

## Champs de l'emplacement publicitaire {/* #ad-place-fields */}
| Champ | Rôle |
| --- | --- |
| Ad place title | Nom de l'emplacement. |
| Banner ads format | Format de largeur et hauteur fixes. |
| HTML prefix / HTML suffix | Balisage facultatif autour de la sortie de la bannière. |
| banner code | Espace réservé prêt à copier sous la forme `{ADS_<id>}`. |
| Activated | État de l'emplacement publicitaire. |

## Onglets {/* #tabs */}
- **Campaign** liste toutes les campagnes avec le titre de campagne, la plage de dates `from–to`, l'emplacement publicitaire et les actions.
- **Banner ads format** liste tous les emplacements publicitaires avec le titre, le format, la taille, le code de bannière et les actions.
- Utilisez le champ de recherche et les boutons de statut pour filtrer les entrées.
- Dupliquer une campagne copie ses paramètres et ses références de médias.
- Supprimer une campagne la masque et renomme ses fichiers médias avec un préfixe deleted.

:::note
L'espace réservé `{ADS_<id>}` déclenche la diffusion de la bannière sur le frontend. Chaque emplacement publicitaire a son propre ID, indiqué dans le **banner code**.
:::

:::note
La diffusion choisit une campagne correspondante aléatoire qui est active, dans sa plage de dates et sous toutes les limites.
:::

:::note
Les robots et les navigateurs inconnus ne reçoivent aucune bannière.
:::

:::note
Les compteurs de vues et de clics sont stockés par visiteur et par campagne.
:::

:::note
Le suivi des clics redirige le visiteur vers l'**Target URL**.
:::

:::note
Les médias de campagne téléversés sont stockés dans le répertoire de contenu et ne peuvent pas exécuter de scripts PHP.
:::

## Voir aussi {/* #see-also */}
- Ajouter le code de bannière à une page : [Modifier et publier un article](../articles/02-edit-and-publish.md).
- Consulter les balises de remplacement : [Balises de remplacement](../../integrator/replacement-tags/01-overview.md).
- Parcourir les types de parties de contenu : [Parties de contenu](../content-parts/index.md).
