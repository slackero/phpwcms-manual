---
title: Contenu externe
description: Inclure le contenu d'un fichier de page local ou d'une adresse web distante dans un article.
sidebar_position: 23
---

# Contenu externe

Utilisez la partie de contenu **Contenu ext.** pour intégrer le contenu d'un fichier ou d'une adresse web dans l'article. Vous pouvez choisir un fichier parmi les fichiers de page ou saisir un chemin ou une URL personnalisée.

![Formulaire de la partie de contenu Ext. content](/img/manual/fr/ext-content/01-editor.webp)

## Ajouter cette partie de contenu {/* #add-this-content-part */}
1. Ouvrez **Articles** dans le menu principal et choisissez **Centre d’articles**.
2. Développez le niveau et cliquez sur le bouton crayon de la ligne de l'article.
3. Choisissez le type de contenu dans la liste déroulante et cliquez sur **Ajouter un nouvel élément de contenu**.
4. Remplissez le formulaire et cliquez sur **Enregistrer & fermer**.

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| File from structure | Utilise le fichier choisi dans la liste de fichiers ci-dessous. |
| Custom path/file or URL | Utilise le chemin ou l'adresse web saisi dans le champ de texte à côté des boutons radio. |
| File/URL | Champ de texte pour le chemin ou l'adresse web personnalisée. Saisissez un chemin de fichier ou une URL complète, par exemple `https://example.com/page.html`. |
| Select file | Liste de fichiers des fichiers de page disponibles. Cliquez sur un bouton radio pour choisir un fichier. Les fichiers acceptés sont les fichiers HTML, texte, modèle et PHP. |

## Configurer la source {/* #configure-the-source */}
1. Choisissez **Fichier de la structure** pour utiliser un fichier de la liste des fichiers de page.
2. Cliquez sur le bouton radio à côté d'un fichier sous **Sélectionner le fichier**. Le fichier sélectionné est stocké directement ; le champ **Fichier/URL** n'est pas utilisé dans ce mode.
3. Ou choisissez **Chemin/fichier ou URL personnalisée** et saisissez un chemin ou une adresse web dans le champ **Fichier/URL**.
4. Cliquez sur **Enregistrer & fermer**.

## Remarques {/* #notes */}
:::note
Le texte d'une adresse web distante est nettoyé avant la sortie. Les scripts, les styles, les gestionnaires d'événements et les éléments inconnus sont supprimés. Les liens et les images continuent de fonctionner car les adresses relatives deviennent absolues.
:::

:::note
Le HTML d'une page distante n'affiche que le contenu entre les balises body, pas la page environnante.
:::

:::note
La partie de contenu n'a pas de modèle. Le texte inclus s'affiche tel quel après nettoyage.
:::

:::note
Les fichiers texte brut sont encodés en HTML lorsqu'ils sont affichés comme texte. Les sauts de ligne ne sont pas convertis, ils se réduisent donc en une seule ligne.
:::

:::note
Les fichiers HTML affichent le contenu entre les balises body. Le balisage sans balise body s'affiche tel quel.
:::

:::note
Le titre et le sous-titre de la partie de contenu s'affichent au-dessus du contenu inclus comme dans les autres parties de contenu.
:::

:::note
Modifiez ou remplacez un fichier de page à la source. La partie de contenu ne copie pas le fichier dans l'article.
:::

:::tip
Ajoutez `CACHE=seconds` comme deuxième mot séparé par un espace après une adresse web pour stocker le contenu récupéré pendant ce nombre de secondes, par exemple `https://example.com/page.html CACHE=3600`.
:::

:::tip
La partie de contenu affiche le même fichier à chaque requête de page. Utilisez l'option de cache en mode URL manuel pour réduire les requêtes distantes.
:::

:::warning
En mode **Chemin/fichier ou URL personnalisée**, l'adresse est vérifiée lors de l'enregistrement. Une adresse mal formée ou une adresse qui n'utilise pas HTTP ou HTTPS est refusée et le champ est vidé. Une adresse valide mais injoignable est conservée.
:::

:::warning
Seuls les fichiers situés dans le dossier des fichiers de page sont acceptés. Un chemin qui sort de ce dossier est vidé lors de l'enregistrement.
:::

:::warning
Lorsque l'installation n'autorise pas le PHP en ligne, les fichiers PHP locaux s'affichent en texte brut au lieu de s'exécuter. Un avertissement sous la liste de fichiers vous le rappelle.
:::

:::warning
Contactez l'administrateur lorsqu'une adresse web distante est refusée. L'installation peut bloquer le contenu distant.
:::

## Voir aussi {/* #see-also */}
- [HTML](02-html.md)
- [Code](04-code.md)
- [Texte brut](00-plaintext.md)
