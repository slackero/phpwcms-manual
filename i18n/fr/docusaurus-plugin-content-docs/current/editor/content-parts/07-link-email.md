---
title: "Lien et e-mail"
description: "Afficher un lien direct ou une adresse mailto sous forme d'une seule ancre."
sidebar_position: 7
---

# Lien et e-mail

Utilisez la partie de contenu **Lien +email** pour afficher un lien sur la page. Le lien peut être une URL externe ou une adresse e-mail, et le texte du lien et sa cible sont la même valeur, une URL externe est donc affichée comme sa propre adresse.

![Le formulaire de la partie de contenu Link & email avec les champs Direct link et Target](/img/manual/fr/link-email/01-editor.webp)

## Ajouter cette partie de contenu {/* #add-this-content-part */}
1. Ouvrez **Articles** dans le menu principal et choisissez **Centre d’articles**.
2. Développez le niveau et cliquez sur le bouton crayon de la ligne de l'article.
3. Choisissez le type de contenu dans la liste déroulante et cliquez sur **Ajouter un nouvel élément de contenu**.
4. Remplissez le formulaire et cliquez sur **Enregistrer & fermer**.

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Template | Sélectionnez un modèle de partie de contenu dans la liste, ou laissez-le vide pour utiliser le modèle par défaut. Cette partie de contenu utilise un balisage de sortie fixe, la sélection ne change donc pas le résultat. |
| Direct link | Saisissez l'URL ou l'adresse e-mail `mailto:`. |
| Target | Choisissez où s'ouvre le lien : dans une nouvelle fenêtre, dans le cadre parent, dans la même fenêtre sans cadres, ou dans le même cadre ou la même fenêtre. Laissez vide pour la valeur par défaut. |

## Exemples {/* #examples */}
Saisissez une adresse e-mail avec le préfixe `mailto:` :

```text
mailto:name@example.com
```

La page affiche l'adresse sans le préfixe, et le lien ouvre un programme de messagerie.

Saisissez une URL externe :

```text
https://www.phpwcms.org/
```

L'adresse complète est affichée comme texte du lien.

## Remarques {/* #notes */}
:::note
Pour une adresse e-mail, saisissez `mailto:` suivi de l'adresse. La page affiche l'adresse sans le préfixe `mailto:`.
:::

:::note
Pour une URL externe, l'adresse fait aussi office de texte visible du lien.
:::

:::note
L'attribut target n'est ajouté que lorsque vous sélectionnez une cible.
:::

:::note
La sortie est enveloppée par les valeurs par défaut de mise en page de votre modèle, le lien apparaît donc dans son propre bloc.
:::

:::note
La sélection **Gabarit** n'a aucun effet sur cette partie de contenu car son balisage est fixe.
:::

:::tip
Le lien est stocké tel que vous le saisissez. Vérifiez le résultat sur la page après l'enregistrement.
:::

## Voir aussi {/* #see-also */}
- [Liste de liens](08-linklist.md) pour plusieurs liens
- [Article teaser/lien](17-teaser-link-article.md) pour un teaser qui pointe vers un article
- [Modifier et publier un article](../articles/02-edit-and-publish.md)
