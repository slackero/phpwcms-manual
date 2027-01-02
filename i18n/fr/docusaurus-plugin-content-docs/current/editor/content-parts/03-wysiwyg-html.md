---
title: "HTML WYSIWYG"
description: "Modifier du texte enrichi formaté avec l'éditeur WYSIWYG configuré et des champs personnalisés facultatifs."
sidebar_position: 3
---

# HTML WYSIWYG

Utilisez la partie de contenu **WYSIWYG html** pour ajouter du texte formaté avec l'éditeur de texte enrichi configuré pour votre compte. L'éditeur produit du HTML, que phpwcms stocke et affiche tel que saisi ; selon le modèle choisi, le formulaire peut afficher des champs personnalisés supplémentaires pour du contenu structuré.

![Le formulaire de la partie de contenu WYSIWYG HTML avec l'éditeur de texte enrichi et des champs personnalisés facultatifs](/img/manual/fr/wysiwyg-html/01-editor.webp)

## Ajouter cette partie de contenu {/* #add-this-content-part */}
1. Ouvrez **Articles** dans le menu principal et choisissez **Centre d’articles**.
2. Développez le niveau et cliquez sur le bouton crayon de la ligne de l'article.
3. Choisissez le type de contenu dans la liste déroulante et cliquez sur **Ajouter un nouvel élément de contenu**.
4. Remplissez le formulaire et cliquez sur **Enregistrer & fermer**.

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Template | Sélectionnez un modèle de partie de contenu dans la liste, ou laissez-le vide pour utiliser le modèle par défaut. Le changer recharge le formulaire lorsque le modèle possède des champs personnalisés. |
| HTML text | Saisissez le contenu principal avec votre éditeur de texte enrichi configuré. |
| Custom fields | Champs facultatifs définis par le modèle, tels que des champs de texte, des zones de texte, des listes déroulantes, des cases à cocher ou des champs numériques. Leurs libellés et options proviennent du modèle. |

## Champs personnalisés {/* #custom-fields */}
- Un champ personnalisé peut être une ligne de texte, une zone de texte multiligne, une sélection dans une liste, un nombre ou un interrupteur oui/non.
- Le modèle définit quels champs personnalisés apparaissent dans le formulaire et comment chaque valeur est affichée sur la page.
- Une zone de texte personnalisée peut utiliser votre éditeur de texte enrichi ou rester en texte brut, selon le modèle.
- Un champ personnalisé peut être affiché en texte brut, en Markdown, en HTML ou avec l'éditeur de texte enrichi.
- Les valeurs d'un champ de sélection proviennent d'une liste fixe définie par le modèle.

## Remarques {/* #notes */}
:::note
L'éditeur affiché dépend du paramètre d'utilisateur du backend : TinyMCE, CKEditor ou une saisie de texte brut.
:::

:::note
À l'enregistrement, le balisage vide final de l'éditeur est supprimé. Les balises vides portant une classe, un ID ou un style sont conservées, les icônes et les espacements survivent donc.
:::

:::note
Les champs personnalisés n'apparaissent que lorsqu'un modèle les définit pour cette partie de contenu.
:::

:::note
Si vous changez le modèle, les valeurs personnalisées saisies restent dans le formulaire comme champs cachés lorsque leur définition passe à un autre modèle.
:::

:::note
Le contenu de votre éditeur est stocké tel que saisi, y compris les sauts de ligne.
:::

:::note
Le titre et le sous-titre de la partie de contenu apparaissent au-dessus du texte lorsque le modèle les affiche.
:::

:::note
Si un champ personnalisé est un champ de sélection, ses options sont fixées par le modèle. Vous pouvez uniquement choisir dans la liste affichée.
:::

:::note
Si un champ personnalisé a une valeur par défaut, le formulaire affiche cette valeur jusqu'à ce que vous la modifiiez.
:::

:::note
La hauteur de l'éditeur est fixe, et le texte plus long défile dans la zone de l'éditeur.
:::

:::tip
Vous pouvez laisser les champs personnalisés facultatifs vides. Le modèle décide si et comment un champ vide est affiché.
:::

:::tip
Vous pouvez coller du contenu formaté depuis d'autres programmes. Vérifiez le résultat, car l'éditeur peut conserver ou supprimer certaines mises en forme.
:::

## Voir aussi {/* #see-also */}
- [HTML](02-html.md) pour du balisage brut
- [Texte brut](00-plaintext.md) pour du texte non formaté
- [Texte avec image](01-text-with-image.md) pour du texte avec une image
- [Profil](../profile/01-profile.md) pour le paramètre d'éditeur de votre utilisateur du backend
