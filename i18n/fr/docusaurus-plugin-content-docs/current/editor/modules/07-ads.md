---
title: Bannières publicitaires
description: Créer des campagnes de bannières et des emplacements publicitaires, puis afficher les bannières sur le frontend avec le code de bannière.
sidebar_position: 7
---

# Bannières publicitaires

Le module Banner ads gère les campagnes de bannières et les emplacements publicitaires. Un emplacement publicitaire est l'espace sur une page. Une campagne fournit le média de bannière et l'URL cible. Ouvrez **Modules** dans le menu principal et choisissez **Gestionnaires d'annonces/bannières**.

![Backend Banner ads avec Create new campaign, Create ad place et les onglets Campaign et Banner ads format](/img/manual/fr/ads/01-ads.webp)

## Créer un emplacement publicitaire {/* #create-an-ad-place */}
1. Ouvrez **Modules** > **Gestionnaires d'annonces/bannières**.
2. Cliquez sur **Créer un emplacement publicitaire**.
3. Saisissez l'**Intitulé de l'emplacement publicitaire**.
4. Sélectionnez un **Format publicitaire**, par exemple Leaderboard ou Banner. La taille en pixels provient du format.
5. Remplissez **Préfixe HTML** et **Suffixe HTML** lorsque la sortie a besoin de balisage d'enveloppe.
6. Laissez **Activé** activé et cliquez sur **Enregistrer & fermer**.
7. Copiez le **Code de bannière** et collez-le dans un article ou un modèle là où la bannière doit apparaître.

:::tip
Pour le code de bannière, collez-le à la position où la publicité doit apparaître.
:::

## Créer une campagne {/* #create-a-campaign */}
1. Ouvrez **Modules** > **Gestionnaires d'annonces/bannières** et cliquez sur **Créer une nouvelle campagne**.
2. Saisissez le **Nom de la campagne** et sélectionnez l'**Emplacement publicitaire**.
3. Saisissez l'**URL cible** et choisissez la fenêtre **Cible**, par exemple `_blank`.
4. Définissez le début dans **Début** et la fin dans **Fin**.
5. Saisissez **Affichages max.**, **Clics max.** et **Affichages max./visiteur** pour limiter la diffusion.
6. Choisissez l'**Type de bannière** et téléversez ou saisissez le média.
7. Remplissez **Texte ALT**, **Texte TITLE**, **Couleur d’arrière-plan** et **Couleur de bordure** si nécessaire.
8. Laissez **Activé** activé et cliquez sur **Enregistrer & fermer**.

:::warning
Le téléversement et la sélection de fichiers médias ne sont possibles que lorsque vous créez une nouvelle campagne.
:::

Le formulaire stocke aussi une note **Annotations** et une option de copie **Enregistrer une copie**.

## Champs de campagne {/* #campaign-fields */}
| Champ | Rôle |
| --- | --- |
| Title of campaign | Nom interne de la campagne. |
| Ad place | Emplacement où la campagne est diffusée. La taille de l'emplacement est affichée en lecture seule. |
| Target URL | Cible du lien de la bannière. |
| Target | Fenêtre dans laquelle le lien s'ouvre : `_blank`, `_top`, `_self` ou `_parent`. |
| When / To | Date et heure de début et de fin de diffusion. |
| Limit to | Limites de diffusion : **Affichages max.**, **Clics max.** et **Affichages max./visiteur** avec un comptage **Unique (Cookie)**. |
| Ad type | **Image**, **Flash (obsolète)**, **HTML**, **Calque Flash (obsolète)** ou **HTML distant**. |
| Media | Image (`gif`, `jpg`, `jpeg`, `png`, `webp`), vidéo (`mp4`, `webm`) ou paquet zip HTML5 avec fichier CSS facultatif. |
| HTML | HTML brut pour les campagnes **HTML** et **HTML distant**. |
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
- **Campagne** liste toutes les campagnes avec le titre de campagne, la plage de dates `from–to`, l'emplacement publicitaire et les actions.
- **Format publicitaire** liste tous les emplacements publicitaires avec le titre, le format, la taille, le code de bannière et les actions.
- Utilisez le champ de recherche et les boutons de statut pour filtrer les entrées.
- Dupliquer une campagne copie ses paramètres et ses références de médias.
- Supprimer une campagne la masque et renomme ses fichiers médias avec un préfixe deleted.

:::note
L'espace réservé `{ADS_<id>}` déclenche la diffusion de la bannière sur le frontend. Chaque emplacement publicitaire a son propre ID, indiqué dans le **Code de bannière**.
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
Le suivi des clics redirige le visiteur vers l'**URL cible**.
:::

:::note
Les médias de campagne téléversés sont stockés dans le répertoire de contenu et ne peuvent pas exécuter de scripts PHP.
:::

## Voir aussi {/* #see-also */}
- Ajouter le code de bannière à une page : [Modifier et publier un article](../articles/02-edit-and-publish.md).
- Consulter les balises de remplacement : [Balises de remplacement](../../integrator/replacement-tags/01-overview.md).
- Parcourir les types de parties de contenu : [Parties de contenu](../content-parts/index.md).
