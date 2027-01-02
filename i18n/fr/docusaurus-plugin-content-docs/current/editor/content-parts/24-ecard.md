---
title: Carte électronique
description: Permettre aux visiteurs de choisir une image et de l'envoyer avec un message personnel sous forme de carte électronique par e-mail.
sidebar_position: 24
---

# Carte électronique

Utilisez la partie de contenu **E-card** pour afficher un formulaire de carte de vœux à choisir et à envoyer. Un visiteur choisit une image, saisit les détails de l'expéditeur et du destinataire et un message facultatif, et le site envoie la carte par e-mail au destinataire.

![Formulaire de la partie de contenu E-card](/img/manual/fr/ecard/01-editor.webp)

## Ajouter cette partie de contenu {/* #add-this-content-part */}
1. Ouvrez **Articles** dans le menu principal et choisissez **Article center**.
2. Développez le niveau et cliquez sur le bouton crayon de la ligne de l'article.
3. Choisissez le type de contenu dans la liste déroulante et cliquez sur **Add new content part**.
4. Remplissez le formulaire et cliquez sur **Save & close**.

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Subject | Ligne d'objet de l'e-mail de carte électronique. Laissez vide pour utiliser la légende de l'image. |
| Selector | Mode de sélection d'une carte par le visiteur : **Radio button** affiche un bouton radio sous chaque image ; **JavaScript functionality** utilise votre code de survol et de clic sur la légende. |
| onMouseOver | Code exécuté lorsque le visiteur pointe sur la légende d'une carte. Utilisé uniquement en mode JavaScript. |
| onClick | Code exécuté lorsque le visiteur clique sur la légende d'une carte. Utilisé uniquement en mode JavaScript. |
| onMouseOut | Code exécuté lorsque le visiteur quitte la légende d'une carte. Utilisé uniquement en mode JavaScript. |
| Image | Images proposées comme cartes. Choisissez-les dans le navigateur d'images, puis ordonnez-les avec **Move up** et **Move down**. |
| Alignment | Alignement du sélecteur de cartes : **Left (default)**, **Center** ou **Right**. |
| Size | Taille de l'image de carte. Définissez **Max. width** et **Max. height** en pixels. Laissez une valeur à 0 pour conserver les proportions de l'image. |
| Column | Nombre d'images de carte par ligne, de 1 à 25. |
| Image space | Espace horizontal entre les images de carte en pixels. |
| Click enlarge | Stocké avec la partie de contenu, mais le moteur de rendu des cartes électroniques ne l'utilise pas ; l'option n'a aucun effet. |
| Title/e-card | Une ligne de légende par image, dans le même ordre que les images. Une ligne commençant par `~` sert uniquement de légende et l'image n'est pas proposée comme carte. Ajoutez une deuxième partie après `\|` pour conserver la première ligne pour la liste de sélection. |
| Form tmpl | Mise en page HTML du formulaire. |
| Sent tmpl | Mise en page HTML du message affiché après un envoi réussi. |
| Mail tmpl | Mise en page HTML de l'e-mail reçu par le destinataire. Laissez vide pour utiliser la mise en page intégrée. |

## Configurer la carte électronique {/* #configure-the-e-card */}
1. Facultatif : saisissez l'**Subject** de l'e-mail. Laissez vide pour utiliser la légende de l'image comme objet.
2. Choisissez le **Selector** : **Radio button** ou **JavaScript functionality**. Remplissez **onMouseOver**, **onClick** et **onMouseOut** uniquement pour le mode JavaScript.
3. Choisissez les images de carte avec le navigateur d'images, puis ordonnez-les avec **Move up** et **Move down**.
4. Définissez **Alignment**, **Size** (**Max. width** et **Max. height**), **Column** et **Image space**.
5. **Click enlarge** n'a aucun effet sur les cartes électroniques ; laissez-le désactivé.
6. Saisissez une ligne de légende par image dans **Title/e-card**. Une ligne commençant par `~` est affichée comme légende uniquement et n'est pas proposée comme carte.
7. Facultatif : modifiez les mises en page **Form tmpl**, **Sent tmpl** et **Mail tmpl**.
8. Cliquez sur **Save & close**.

## Remarques {/* #notes */}
:::note
Un envoi réussi affiche le texte de confirmation et envoie la carte immédiatement par e-mail. Rien n'est stocké dans le backend.
:::

:::note
Les mises en page du formulaire, de la confirmation et de l'e-mail utilisent des espaces réservés tels que `###ECARD_CHOOSER###`, `###ECARD_TITLE###`, `###ECARD_IMAGE###`, `###SENDER_NAME###`, `###SENDER_EMAIL###`, `###SENDER_MESSAGE###`, `###RECIPIENT_NAME###`, `###RECIPIENT_EMAIL###` et `###ECARD_SUBJECT###`. La liste de sélection remplace `###ECARD_CHOOSER###` ; une balise form est ajoutée automatiquement autour de votre mise en page, n'incluez donc pas de balises `<form>`.
:::

:::note
La carte est envoyée avec les paramètres d'e-mail du site.
:::

:::warning
Le visiteur doit saisir des adresses e-mail valides pour l'expéditeur et le destinataire. Lorsqu'une adresse manque ou est invalide, le formulaire affiche une erreur et conserve les valeurs saisies.
:::

## Voir aussi {/* #see-also */}
- [Formulaire](25-form.md)
- [Images](09-images.md)
- [Centre de fichiers](../files-images/01-file-center.md)
