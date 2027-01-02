---
title: FAQ
description: Afficher une question avec une réponse formatée et une image facultative.
sidebar_position: 33
---

# FAQ

Utilisez la partie de contenu **FAQ** pour afficher une question avec sa réponse, et ajoutez une partie de contenu FAQ par question pour construire une liste. Les mises en page fournies peuvent afficher les entrées sous forme de cartes ou d'accordéons repliables.

![Paramètres FAQ dans l'éditeur d'article](/img/manual/fr/faq/01-editor.webp)

## Ajouter cette partie de contenu {/* #add-this-content-part */}
1. Ouvrez **Articles** dans le menu principal et choisissez **Centre d’articles**.
2. Développez le niveau et cliquez sur le bouton crayon de la ligne de l'article.
3. Choisissez le type de contenu dans la liste déroulante et cliquez sur **Ajouter un nouvel élément de contenu**.
4. Remplissez le formulaire et cliquez sur **Enregistrer & fermer**.

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Template | Mise en page de la question et de la réponse, telles que des cartes ou un accordéon repliable. |
| Question | Question en texte brut. Elle est affichée comme un titre. |
| Answer | Réponse formatée dans l'éditeur de texte enrichi. |
| Image | Image facultative sélectionnée dans le centre de fichiers. Utilisez le bouton de suppression pour la retirer. |
| Size | **Largeur max.** et **Hauteur max.** limitent l'image en pixels. **Clicker pour agrandir** lie l'image à une vue plus grande. |
| Caption | Texte sous l'image. La première ligne est affichée comme texte de légende. Les lignes suivantes définissent les données de lien et de titre de la légende. |

### Image et légende {/* #image-and-caption */}
- Sélectionnez une image dans le centre de fichiers. L'aperçu apparaît à côté du champ de légende.
- La première ligne de légende s'affiche sous l'image.
- Les lignes de légende suivantes définissent le lien et le titre de l'image.
- Un lien de légende remplace le lien **Clicker pour agrandir**.

## Remarques {/* #notes */}
:::note
Le champ Question est du texte brut. Utilisez le champ Answer pour la mise en forme, les listes et les liens.
:::

:::note
La liste **Gabarit** propose les modèles du jeu de modèles actif (par exemple `bootstrap-5:accordion.tmpl`) plus `default.tmpl`. Lorsqu'aucun modèle n'est stocké, phpwcms revient à `faq.tmpl` du jeu de modèles actif, qui affiche le titre et le sous-titre de la partie de contenu lorsqu'ils sont remplis. Seul le repli intégré et `default.tmpl` les masquent.
:::

:::note
Si vous laissez le champ image vide, l'entrée FAQ n'affiche que la question et la réponse.
:::

:::note
Les mises en page d'accordéon fournies permettent à chaque entrée de s'ouvrir seule. Les cartes affichent tout le contenu d'un coup.
:::

:::note
Le modèle contrôle si la question apparaît comme un titre ou comme un bouton.
:::

:::note
**Largeur max.** et **Hauteur max.** limitent l'image affichée avec la réponse.
:::

:::note
Le champ **Réponse** accepte le même formatage de texte enrichi que les autres champs de texte enrichi.
:::

:::note
Un lien dans la légende a priorité sur **Clicker pour agrandir**.
:::

:::tip
Ajoutez une partie de contenu par question. Utilisez le même **Gabarit** pour toutes les entrées d'une même liste FAQ.
:::

:::tip
Utilisez le bouton de suppression à côté de **Image** pour retirer une image avant d'enregistrer.
:::

:::tip
Vérifiez la liste FAQ dans le frontend après avoir modifié le **Gabarit** d'une entrée.
:::

:::tip
Gardez le texte des questions court pour que le titre ou le bouton d'accordéon reste lisible.
:::

## Voir aussi {/* #see-also */}
- [Recette](32-recipe.md)
- [Custom CP](36-custom-cp.md)
- [Onglets](35-tabs.md)
