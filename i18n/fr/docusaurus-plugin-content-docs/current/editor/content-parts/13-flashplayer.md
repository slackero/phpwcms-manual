---
title: Lecteur multimédia HTML5/Flash
description: Lire de la vidéo ou de l'audio avec un lecteur multimédia prenant en charge plusieurs sources de formats et un repli Flash facultatif.
sidebar_position: 13
---

# Lecteur multimédia HTML5/Flash

Utilisez la partie de contenu **Lecteur multimédia** pour ajouter un lecteur multimédia pour la vidéo ou l'audio. Vous pouvez ajouter un fichier source pour chaque format afin que le lecteur fonctionne dans davantage de navigateurs, et définir une image de poster, des légendes, des marqueurs et le comportement du lecteur.

## Ajouter cette partie de contenu {/* #add-this-content-part */}
1. Ouvrez **Articles** dans le menu principal et choisissez **Centre d’articles**.
2. Développez le niveau et cliquez sur le bouton crayon de la ligne de l'article.
3. Choisissez le type de contenu dans la liste déroulante et cliquez sur **Ajouter un nouvel élément de contenu**.
4. Remplissez le formulaire et cliquez sur **Enregistrer & fermer**.

![Formulaire de la partie de contenu HTML5/Flash media player avec les sources de formats et les paramètres du lecteur](/img/manual/fr/flashplayer/01-editor.webp)

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Template | Sélectionnez le modèle pour la sortie du lecteur. L'option **Par défaut** utilise le modèle du jeu de modèles actif. |
| Player size | Choisissez une taille prédéfinie ou saisissez **Largeur** et **Hauteur** en pixels. Les préréglages couvrent de 240p à 4k et les formats 21:9. |
| HTML5 H.264 | Ajoutez un fichier source ou une URL pour les formats vidéo et audio H.264, tels que MP4, MOV, M4A ou MP3. |
| HTML5 WebM | Ajoutez un fichier source ou une URL au format WebM. |
| HTML5 Ogg | Ajoutez un fichier source ou une URL au format Ogg, tels que OGV ou OGA. |
| Flash | Ajoutez un fichier source ou une URL de repli. Accepte les formats médias et d'image tels que MP4, MP3, FLV, SWF, JPG ou PNG. |
| Caption | Ajoutez un texte qui apparaît avec le lecteur là où le modèle le place. |
| Link | Ajoutez une URL et, comme deuxième mot, une cible pour le lien de la légende. |
| Thumbnail | Sélectionnez une image de poster qui apparaît avant la lecture. |
| Markers | Ajoutez une ligne par marqueur. Les parties sont séparées par une barre verticale : `time \| text \| overlay text \| css class`. Le temps est en secondes, par exemple `10.5`. |
| HTML5 only | Affiche un lecteur HTML5 simple sans le script Video.js et sans repli Flash. |
| Audio only | Affiche un lecteur audio et traite les sources comme des fichiers audio. |
| Autostart | Lance la lecture dès le chargement de la page. |
| Loop | Répète le média une fois terminé. |
| Hide HTML5 download button | Masque le bouton de téléchargement dans les commandes du lecteur. |
| Preload | Définit comment le navigateur charge le média : **Auto (Système)**, **Metadata** ou **Eteint**. |
| Skin HTML5 | Choisissez le style des commandes du lecteur HTML5. |
| Controlbar | Choisissez **Par défaut**, **Cacher** ou **Survole** pour la barre de commandes. **Cacher** masque la barre. |
| Volume | Définissez le volume de départ de 0 à 100. La valeur 0 démarre le lecteur en sourdine. |
| Background color (HEX) | Définissez la couleur d'arrière-plan de la barre de commandes Flash. |
| Foreground color (HEX) | Définissez la couleur du texte et des icônes de la barre de commandes Flash. |
| Watermark (URL) | Ajoutez une image de logo en superposition pour le lecteur Flash. |

## Remarques {/* #notes */}
:::note
Ajoutez autant de sources de formats que vos navigateurs en ont besoin. Le lecteur choisit une source que le navigateur du visiteur peut lire.
:::

:::note
Utilisez **Vignette** pour afficher une image d'aperçu avant la lecture. Une source avec une extension d'image annule l'image de poster.
:::

:::note
Les options **Média Flash**, **Couleur d’arrière-plan**, **Couleur de premier plan** et **Filigrane** n'affectent que le repli Flash. Lorsque **Afficher en HTML5 uniquement** est activé, elles sont ignorées.
:::

:::note
Les marqueurs se positionnent sur un temps en secondes. Un lien peut sauter à une position du lecteur avec le paramètre d'URL `?fmp=<content part ID>-<seconds>`.
:::

:::note
Activez **Audio uniquement** pour les fichiers MP3 et autres fichiers audio afin que le navigateur traite la source comme de l'audio.
:::

:::tip
Pour un seul fichier média simple, utilisez **Multimédia**.
:::

:::warning
Les fichiers du centre de fichiers sont lus via le lien de téléchargement du fichier. Assurez-vous que le fichier est public et actif.
:::

## Voir aussi {/* #see-also */}
- [Multimédia](12-multimedia.md)
- [Centre de fichiers](../files-images/01-file-center.md)
- [Modifier et publier un article](../articles/02-edit-and-publish.md)
