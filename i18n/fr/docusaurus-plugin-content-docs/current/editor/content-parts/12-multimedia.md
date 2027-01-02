---
title: Multimédia
description: Intégrer un fichier multimédia vidéo, audio ou Flash depuis le centre de fichiers ou une URL externe.
sidebar_position: 12
---

# Multimédia

Utilisez la partie de contenu **Multimédia** pour insérer un fichier vidéo ou audio dans un article depuis le centre de fichiers ou une URL externe. Vous pouvez définir le type de lecteur, la taille et la position, et ajouter une image et un texte de repli.

## Ajouter cette partie de contenu {/* #add-this-content-part */}
1. Ouvrez **Articles** dans le menu principal et choisissez **Centre d’articles**.
2. Développez le niveau et cliquez sur le bouton crayon de la ligne de l'article.
3. Choisissez le type de contenu dans la liste déroulante et cliquez sur **Ajouter un nouvel élément de contenu**.
4. Remplissez le formulaire et cliquez sur **Enregistrer & fermer**.

![Formulaire de la partie de contenu Multimedia avec les options de type de média, de lecteur et de source](/img/manual/fr/multimedia/01-editor.webp)

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Template | Sélectionnez le modèle pour la sortie du lecteur. L'option **Par défaut** utilise le modèle du jeu de modèles actif. |
| Media type | Choisissez **Flash (obsolète)**, **Audio** ou **Média Flash**. Choisir **Média Flash** bascule le lecteur sur **Flash Plugin**. Choisir **Flash (obsolète)** ou **Audio** ramène le lecteur sur un lecteur HTML5. |
| Player | Choisissez **Quicktime**, **RealPlayer**, **MediaPlayer** ou **Flash Plugin**. Les trois premiers affichent le média dans un lecteur HTML5. **Flash Plugin** utilise un objet Flash. |
| Show control bar | Affiche les commandes du lecteur. |
| Autoplay | Lance la lecture dès le chargement de la page. |
| Flash transparent | Affiche l'arrière-plan Flash comme transparent au lieu d'opaque. Cette option ne s'applique qu'à Flash. |
| Source | Choisissez **Interne** et prenez un fichier dans le centre de fichiers, ou choisissez **Externe** et saisissez une URL complète. |
| Position | Placez le lecteur en haut à gauche, en haut au centre, en haut à droite, flottant à gauche ou flottant à droite du flux de l'article. |
| Width | Définissez la largeur du lecteur en pixels. |
| Height | Définissez la hauteur du lecteur en pixels. |
| Alt. image | Sélectionnez une image qui apparaît comme contenu de repli dans le lecteur. |
| Alt. text | Ajoutez un texte qui apparaît sous l'image de repli. |

## Remarques {/* #notes */}
:::note
Un fichier média du centre de fichiers est lu depuis l'archive de fichiers. Vérifiez que le fichier y est disponible.
:::

:::note
Choisir **Média Flash** bascule le lecteur sur **Flash Plugin**. Pour réutiliser un lecteur HTML5, choisissez **Flash (obsolète)** ou **Audio**.
:::

:::note
**Afficher la barre de contrôle** ajoute des boutons lecture et pause au lecteur HTML5. Désactivez-le pour un lecteur sans commandes.
:::

:::note
Utilisez les boutons de taille prédéfinie pour remplir des tailles courantes, ou saisissez vous-même **Largeur** et **Hauteur**. Le bouton d'effacement vide les deux champs.
:::

:::note
**Image alternative** et **Texte alternatif** sont affichés pendant le chargement du média et dans les navigateurs incapables de lire le fichier.
:::

:::note
**Flash transparent** laisse l'arrière-plan de la page apparaître à travers le lecteur Flash, par exemple derrière une vidéo transparente.
:::

:::note
Un seul fichier média tient dans cette partie de contenu. Pour un lecteur avec plusieurs sources de formats, utilisez **Lecteur multimédia**.
:::

:::tip
Pour un seul fichier MP3 ou vidéo sans options supplémentaires, cette partie de contenu suffit.
:::

:::warning
Une URL externe est utilisée avant un fichier interne lorsque les deux sont définis.
:::

:::warning
Les fichiers internes doivent être publics et actifs dans le centre de fichiers. Les fichiers nécessitant une connexion frontend ne sont lus que par les visiteurs connectés.
:::

:::warning
**Lecture automatique** lance le média au chargement de la page. De nombreux navigateurs bloquent la lecture automatique avec son jusqu'à ce que le visiteur interagisse avec la page.
:::

:::warning
Si aucune source média n'est définie, seuls le titre et le sous-titre de la partie de contenu sont affichés.
:::

## Voir aussi {/* #see-also */}
- [Lecteur multimédia HTML5/Flash](13-flashplayer.md)
- [Centre de fichiers](../files-images/01-file-center.md)
- [Modifier et publier un article](../articles/02-edit-and-publish.md)
