---
title: Sondage
description: Lancer un sondage à choix unique et afficher les résultats sous forme de barres de pourcentage après le vote.
sidebar_position: 31
---

# Sondage

Utilisez la partie de contenu **Enquête** pour ajouter un vote à choix unique. Les visiteurs sélectionnent un choix et le soumettent, puis voient les résultats sous forme de barres de pourcentage ; chaque visiteur peut voter une fois par adresse IP.

![Paramètres du sondage dans l'éditeur d'article](/img/manual/fr/poll/01-editor.webp)

## Ajouter cette partie de contenu {/* #add-this-content-part */}
1. Ouvrez **Articles** dans le menu principal et choisissez **Centre d’articles**.
2. Développez le niveau et cliquez sur le bouton crayon de la ligne de l'article.
3. Choisissez le type de contenu dans la liste déroulante et cliquez sur **Ajouter un nouvel élément de contenu**.
4. Remplissez le formulaire et cliquez sur **Enregistrer & fermer**.

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| CSS [class] | Classe CSS facultative pour le conteneur du sondage. |
| Button text | Texte du bouton de vote. |
| Choices | Choix de réponse, un par ligne. Chaque ligne correspond à l'image située à la même position. |
| Image | Image facultative pour chaque choix. Sélectionnez les images dans le centre de fichiers et utilisez les boutons fléchés pour définir l'ordre. |
| Size | **Largeur max.** et **Hauteur max.** limitent les images de choix en pixels. **Clicker pour agrandir** définit l'option d'agrandissement pour les images sélectionnées. |

### Exemple de choix {/* #example-choices */}
```text
Yes
No
Not sure
```

## Remarques {/* #notes */}
:::note
Les choix sont du texte brut. Les sauts de ligne définissent l'ordre des réponses.
:::

:::note
L'ordre des images correspond à l'ordre des choix. La première image appartient à la première ligne de choix.
:::

:::note
Laissez le champ image vide pour afficher des choix uniquement textuels.
:::

:::note
Le résultat affiche chaque choix, son image, un pourcentage et une barre.
:::

:::note
**Largeur max.** limite les images de choix. Laissez **Hauteur max.** à 0 pour conserver les proportions de l'image.
:::

:::note
Le formulaire de vote et le résultat utilisent les mêmes limites de taille d'image.
:::

:::note
**Clicker pour agrandir** est stocké avec les images mais ne modifie pas les images du sondage dans cette version.
:::

:::note
Les visiteurs voient le résultat immédiatement après avoir voté. Les visites ultérieures depuis la même adresse IP affichent le tableau de résultats.
:::

:::note
Le sondage ne stocke que les totaux des votes. Il ne conserve pas de relevés de votes individuels.
:::

:::warning
Chaque visiteur vote une fois par adresse IP. Après le vote, le formulaire est remplacé par le tableau de résultats.
:::

:::warning
Changer l'ordre des lignes de choix change aussi quel total stocké correspond à quel texte.
:::

## Voir aussi {/* #see-also */}
- [Formulaire](25-form.md)
- [Livre d'or/commentaire](28-guestbook.md)
- [Connexion frontend](34-frontend-login.md)
