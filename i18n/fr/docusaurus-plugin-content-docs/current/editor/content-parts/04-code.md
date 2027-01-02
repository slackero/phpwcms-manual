---
title: "Code"
description: "Publier des extraits de code source échappés pour un affichage comme code."
sidebar_position: 4
---

# Code

Utilisez la partie de contenu **Code** pour afficher du code source comme du code source : phpwcms échappe le texte et l'affiche dans un bloc de code. L'extrait n'est jamais exécuté, et des marqueurs tels que les balises de remplacement sont affichés littéralement.

![Le formulaire de la partie de contenu Code avec l'éditeur de code source](/img/manual/fr/code/01-editor.webp)

## Ajouter cette partie de contenu {/* #add-this-content-part */}
1. Ouvrez **Articles** dans le menu principal et choisissez **Centre d’articles**.
2. Développez le niveau et cliquez sur le bouton crayon de la ligne de l'article.
3. Choisissez le type de contenu dans la liste déroulante et cliquez sur **Ajouter un nouvel élément de contenu**.
4. Remplissez le formulaire et cliquez sur **Enregistrer & fermer**.

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Template | Sélectionnez un modèle de partie de contenu dans la liste, ou laissez-le vide pour utiliser le modèle par défaut. |
| Code | Saisissez le code source. Le champ ouvre un éditeur de code avec coloration syntaxique PHP. |

## Exemple {/* #example */}
Saisissez directement l'extrait dans le champ **Code** :

```php
<?php
echo "Hello world";
?>
```

L'extrait est affiché tel que saisi et n'est pas exécuté.

## Remarques {/* #notes */}
:::note
Le code est stocké sans suppression des espaces. Les lignes vides en début d'extrait sont conservées.
:::

:::note
Les caractères HTML tels que `<`, `>` et `&` sont échappés, le balisage est donc affiché au lieu d'être interprété.
:::

:::note
Les espaces sont préservés, et chaque tabulation est affichée comme quatre espaces.
:::

:::note
Les crochets et les accolades sont transformés en entités HTML, la syntaxe des balises de remplacement dans l'extrait est donc affichée littéralement et n'est jamais traitée.
:::

:::note
Si le modèle n'enveloppe pas le code dans un élément `<pre>`, les sauts de ligne sont convertis en sauts de ligne HTML.
:::

:::note
La coloration syntaxique de l'éditeur suit la syntaxe PHP. Elle est uniquement une aide à la saisie et n'affecte pas le texte stocké.
:::

:::note
Le titre et le sous-titre de la partie de contenu apparaissent au-dessus du bloc de code lorsque le modèle les affiche.
:::

:::note
Les lignes longues ne sont pas renvoyées à la ligne sauf si le modèle prévoit ce retour.
:::

:::tip
Vérifiez la page après l'enregistrement pour confirmer que le bloc de code se trouve dans la mise en page prévue.
:::

## Voir aussi {/* #see-also */}
- [HTML](02-html.md) et [HTML WYSIWYG](03-wysiwyg-html.md) pour rendre du balisage au lieu de l'afficher
- [Texte brut](00-plaintext.md) pour du texte non formaté sans bloc de code
