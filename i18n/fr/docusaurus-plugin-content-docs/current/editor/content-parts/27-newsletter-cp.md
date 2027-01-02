---
title: Newsletter
description: Permettre aux visiteurs de s'abonner à des listes de newsletter avec un e-mail de confirmation en double opt-in.
sidebar_position: 27
---

# Newsletter

Utilisez la partie de contenu **Lettres d’infos > expédiées** pour ajouter un formulaire d'abonnement. Les visiteurs saisissent leur adresse e-mail et un nom facultatif, choisissent une ou plusieurs listes et confirment l'abonnement par un e-mail de vérification ; le module newsletter utilise les adresses confirmées pour l'envoi.

![Paramètres du formulaire d'abonnement à la newsletter dans l'éditeur d'article](/img/manual/fr/newsletter-cp/01-editor.webp)

## Ajouter cette partie de contenu {/* #add-this-content-part */}
1. Ouvrez **Articles** dans le menu principal et choisissez **Centre d’articles**.
2. Développez le niveau et cliquez sur le bouton crayon de la ligne de l'article.
3. Choisissez le type de contenu dans la liste déroulante et cliquez sur **Ajouter un nouvel élément de contenu**.
4. Remplissez le formulaire et cliquez sur **Enregistrer & fermer**.

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Subscription | Listes proposées dans le formulaire. Déplacez les listes de la colonne de droite vers la colonne de gauche. Sélectionnez **Tous les abonnements** pour proposer toutes les listes. |
| Label email | Libellé de la saisie d'e-mail. |
| Table align | Alignement du formulaire : **Par défaut**, **À gauche**, **Au centre** ou **À droite**. |
| Label name | Libellé de la saisie de nom facultative. |
| Button text | Texte du bouton de soumission. |
| Label subscr. | Légende au-dessus des cases à cocher des listes. |
| All subscr. | Libellé de la case à cocher pour toutes les abonnements. |
| Info text | Paragraphe au-dessus du formulaire. |
| Success text | Message affiché après une soumission valide. `{NEWSLETTER_EMAIL}` est remplacé par l'adresse de l'abonné. |
| URL 1 | Page à ouvrir après que l'abonné a confirmé l'adresse. |
| URL 2 | Page à ouvrir après que l'abonné a supprimé l'adresse. |
| ReCAPTCHA | Protection contre les robots : **Eteint**, **Invisible reCAPTCHA** ou **ReCAPTCHA v2**. |
| Settings | Clé du site, clé secrète et options d'affichage pour le type de reCAPTCHA sélectionné. |
| Regist.email | E-mail de vérification pour les nouveaux abonnés. |
| Logoff.email | E-mail pour les abonnés existants qui mettent à jour leur adresse. |
| Change.email | E-mail de vérification pour les adresses modifiées. Utilise l'e-mail d'inscription lorsqu'il est vide. |

## Remarques {/* #notes */}
:::note
Les textes d'e-mail acceptent `{NEWSLETTER_NAME}`, `{NEWSLETTER_EMAIL}`, `{NEWSLETTER_VERIFY}`, `{NEWSLETTER_DELETE}`, `{IP}` et `{DATE:m/d/Y}`. Utilisez `[SUBJECT]...[/SUBJECT]` pour définir l'objet de l'e-mail.
:::

:::note
Laissez un champ d'e-mail vide pour utiliser le message de vérification intégré.
:::

:::note
Le libellé et le texte du bouton acceptent les balises de langue `@@...@@`. Par exemple, `@@Subscribe@@` utilise la traduction pour la langue du visiteur.
:::

:::note
Lorsque vous proposez exactement une liste, les visiteurs ne voient aucune case à cocher. Le formulaire les y abonne.
:::

:::note
Les visiteurs doivent confirmer l'adresse par l'e-mail avant que l'adresse soit comptée comme vérifiée.
:::

:::note
Si **URL 1** ou **URL 2** est vide, l'abonné reste sur la page de confirmation après l'action.
:::

:::note
Les styles du formulaire suivent le modèle de site actif. L'option d'alignement s'applique là où le modèle la prend en charge.
:::

:::warning
Un abonné qui modifie une adresse existante doit reconfirmer les listes.
:::

## Voir aussi {/* #see-also */}
- [Abonnements à la newsletter](../messaging/03-subscriptions.md)
- [Newsletter](../messaging/01-newsletter.md)
- [Langues](../languages/01-languages.md)
- [Module Newsletter](../modules/06-newsletter.md)
